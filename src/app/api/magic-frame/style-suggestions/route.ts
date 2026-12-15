import {NextRequest,NextResponse} from 'next/server';
import {checkAdminAuth} from '@/lib/admin-auth';
import {getClientIp,checkTrackLimit} from '@/lib/ratelimit';
import {Redis} from '@upstash/redis';
import {appendFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';

const key='mf:style-suggestions';
const local=process.env.NODE_ENV==='development';
const file=join(process.cwd(),'.next','style-suggestions.jsonl');
export async function POST(req:NextRequest){
    if(!await checkTrackLimit('suggest:'+getClientIp(req)))return new NextResponse(null,{status:429});
    if(Number(req.headers.get('content-length'))>4096)return new NextResponse(null,{status:413});
    const input=await req.json().catch(()=>null);
    const text=typeof input?.text==='string'?input.text.trim():'';
    if(!text||text.length>300)return new NextResponse(null,{status:400});
    const item={date:new Date().toISOString(),text};
    try{
        if(local)await appendFile(file,JSON.stringify(item)+'\n');
        else await Redis.fromEnv().lpush(key,item);
        return NextResponse.json({ok:true});
    }catch{return new NextResponse(null,{status:503})}
}
export async function GET(req:NextRequest){
    if(!await checkAdminAuth(req))return new NextResponse(null,{status:403});
    try{
        const rows=local?(await readFile(file,'utf8').catch((e)=>{if(e.code==='ENOENT')return '';throw e})).split('\n').filter(Boolean).slice(-100).reverse().map(line=>JSON.parse(line))
            :await Redis.fromEnv().lrange(key,0,99);
        return NextResponse.json(rows,{headers:{'Cache-Control':'private, no-store'}});
    }catch{return new NextResponse(null,{status:503})}
}
