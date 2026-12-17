import { createHash, verify } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

const publicKey = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAvPVhJnSkIvaEC6OjxaqKNlGADA188X0lpu4pt/TpMQ8=
-----END PUBLIC KEY-----`;

export async function POST(req: Request) {
    const body = await req.text();
    const signature = Buffer.from(req.headers.get('x-notice-signature') || '', 'base64');
    if (body.length > 16000 || signature.length !== 64 || !verify(null, Buffer.from(body), publicKey, signature))
        return new Response(null, {status: 403});
    const { at, refs, names, since, salt, parcels=[] } = JSON.parse(body);
    if (!Number.isSafeInteger(at) || Math.abs(Date.now()-at)>120000)
        return new Response(null,{status:400});
    if (names !== undefined) {
        if (!Array.isArray(names) || !Array.isArray(parcels) || !(names.length+parcels.length) ||
            names.length+parcels.length>200 ||
            ![...names,...parcels].every(n=>typeof n==='string' && /^[a-f0-9]{64}$/.test(n)) ||
            typeof salt!=='string' || !/^[a-f0-9]{32}$/.test(salt) ||
            !Number.isSafeInteger(since) || since<at-31*86400000 || since>at)
            return new Response(null,{status:400});
        const wanted = new Set(names);
        const tracking = new Set(parcels);
        const hash = (value:string) => createHash('sha256').update(salt+':'+value).digest('hex');
        const items = [];
        // Only return matches for this batch. Never expose photos, names or phone numbers.
        for (let offset=0; ; offset+=500) {
            const {data,error} = await supabaseAdmin.from('magic_frame_users')
                .select('id,name,phone,source,image_url,submitted_at,tracking_number')
                .eq('submitted',true).gte('updated_at',new Date(since).toISOString())
                .order('id').range(offset,offset+499);
            if (error || !data) return new Response(null,{status:503});
            for (const row of data) {
                if (!row.image_url || /[?&]notice=/.test(row.image_url)) continue;
                const latest = Number(/[?&]v=(\d{13})(?:&|$)/.exec(row.image_url)?.[1]) || Date.parse(row.submitted_at);
                if (!(latest>=since && latest<=at+60000)) continue;
                const name = String(row.name || '').normalize('NFC').replace(/\s/g,'').toLowerCase();
                const base = name.replace(/\d+$/, '');
                const key = hash('name:'+name);
                const alias = hash('name:'+base);
                const number = String(row.tracking_number || '').replace(/[\s-]/g,'');
                const parcel = /^\d{8,20}$/.test(number) ? hash('parcel:'+number) : '';
                if (!wanted.has(key) && !wanted.has(alias) && !tracking.has(parcel)) continue;
                const tail = String(row.phone || '').replace(/\D/g,'').slice(-4);
                items.push({id:hash('id:'+row.id), key, alias, parcel, source:row.source,
                    phone:tail.length===4 ? hash('phone:'+tail) : null,
                    first:Date.parse(row.submitted_at)||latest, latest});
            }
            if (data.length<500) break;
        }
        return NextResponse.json({items,version:2},{headers:{'Cache-Control':'private, no-store'}});
    }
    if (!Array.isArray(refs)
        || !refs.length || refs.length>40 || !refs.every(v=>typeof v==='string' && /^[a-f0-9]{32}$/.test(v)))
        return new Response(null,{status:400});
    const {data,error} = await supabaseAdmin.from('magic_frame_users')
        .select('image_url,submitted_at').eq('submitted',true)
        .or(refs.map(r=>'image_url.like.*notice='+r).join(','));
    if (error) return new Response(null,{status:503});
    const items = (data || []).flatMap(row=>{
        const match = /[?&]v=(\d{13})&notice=([a-f0-9]{32})$/.exec(row.image_url || '');
        if (!match || !refs.includes(match[2])) return [];
        const latest=Number(match[1]);
        return [{ref:match[2],latest,first:Date.parse(row.submitted_at)||latest}];
    });
    return NextResponse.json({items},{headers:{'Cache-Control':'private, no-store'}});
}
