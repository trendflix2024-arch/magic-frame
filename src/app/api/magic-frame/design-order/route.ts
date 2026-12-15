import {NextRequest,NextResponse} from 'next/server';
import {createHash,randomUUID} from 'node:crypto';
import {Redis} from '@upstash/redis';
import {supabaseAdmin as db} from '@/lib/supabase-admin';
import {designs,designPrice} from '@/lib/design-options';
import {checkTrackLimit,getClientIp} from '@/lib/ratelimit';
import {POST as upload} from '../upload/route';

type Pending={userId:string;hash:string;id:string;imageUrl?:string};
const fail=(status=400)=>NextResponse.json({success:false},{status});
export async function POST(req:NextRequest){
    const secret=process.env.TOSS_SECRET_KEY;
    if(process.env.NEXT_PUBLIC_MF_DESIGN_CHECKOUT!=='true'||!secret)return fail(503);
    if(!await checkTrackLimit('design:'+getClientIp(req)))return fail(429);
    try{
        const {buyer,id,hash,orderId,image,paymentKey,amount}=await req.json();
        const design=designs.find(d=>d[0]===id);
        if(!design||!buyer?.userId||!buyer.phone||!buyer.name)return fail();
        const {data:user}=await db.from('magic_frame_users').select('id,name,phone,submitted,image_url')
            .eq('id',buyer.userId).eq('name',buyer.name).eq('phone',buyer.phone.replace(/\D/g,'')).single();
        if(!user)return fail(403);
        const redis=Redis.fromEnv();
        const prefix='mf:design:';
        const guard=prefix+'lock:'+user.id;
        if(!orderId){
            if(user.submitted||!(/^[a-f0-9]{64}$/).test(hash)||await redis.get(guard))return fail(409);
            const key='md-'+randomUUID();
            await redis.set(prefix+key,{userId:user.id,hash,id},{ex:1800});
            return NextResponse.json({orderId:key});
        }
        if(!/^md-[a-f0-9-]{36}$/.test(orderId)||!paymentKey||amount!==designPrice||
            typeof image!=='string'||image.length>3800000||!image.startsWith('data:image/jpeg;base64,/9j/'))return fail();
        const order=await redis.get<Pending>(prefix+orderId);
        if(!order||order.userId!==user.id||order.id!==id||order.hash!==createHash('sha256').update(image).digest('hex'))return fail(403);
        if(order.imageUrl)return NextResponse.json({imageUrl:order.imageUrl});
        if(user.submitted)return fail(409);
        const acquired=await redis.set(guard,orderId,{nx:true,ex:1800});
        if(!acquired&&await redis.get(guard)!==orderId)return fail(409);
        await redis.expire(prefix+orderId,86400);
        const headers={Authorization:'Basic '+Buffer.from(secret+':').toString('base64')};
        const base='https://api.tosspayments.com/v1/payments/';
        let res=await fetch(base+'confirm',{method:'POST',headers:{...headers,'Content-Type':'application/json','Idempotency-Key':orderId},
            body:JSON.stringify({paymentKey,orderId,amount})});
        if(!res.ok)res=await fetch(base+encodeURIComponent(paymentKey),{headers,cache:'no-store'});
        if(!res.ok)return fail(402);
        const paid=await res.json();
        if(paid.status!=='DONE'||paid.orderId!==orderId||paid.totalAmount!==designPrice||paid.currency!=='KRW'||paid.paymentKey!==paymentKey)return fail(402);
        await redis.expire(guard,86400);
        const {data:existing,error}=await db.from('magic_frame_orders').select('user_id,toss_payment_key').eq('toss_order_id',orderId).maybeSingle();
        if(error||existing&&(existing.user_id!==user.id||existing.toss_payment_key!==paymentKey))return fail(409);
        if(!existing){
            const saved=await db.from('magic_frame_orders').insert({user_id:user.id,product_id:'mf-design-'+id,product_name:'액자 디자인 · '+design[1],
                amount:designPrice,quantity:1,toss_order_id:orderId,toss_payment_key:paymentKey,status:'paid',buyer_name:user.name,buyer_phone:user.phone});
            if(saved.error)return fail(503);
        }
        const form=new FormData();
        form.append('image',new Blob([Uint8Array.from(Buffer.from(image.split(',')[1],'base64'))],{type:'image/jpeg'}),'design.jpg');
        form.append('imageType','single');form.append('userId',user.id);
        const result=await upload(new NextRequest(req.url,{method:'POST',body:form}));
        if(!result.ok)return fail(503);
        const {imageUrl}=await result.json();
        await redis.set(prefix+orderId,{...order,imageUrl},{ex:3600});
        await redis.del(guard);
        return NextResponse.json({imageUrl});
    }catch{return fail(503)}
}
