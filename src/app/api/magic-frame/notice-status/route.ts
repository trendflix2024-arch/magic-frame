import { verify } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

const publicKey = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAvPVhJnSkIvaEC6OjxaqKNlGADA188X0lpu4pt/TpMQ8=
-----END PUBLIC KEY-----`;

export async function POST(req: Request) {
    const body = await req.text();
    const signature = Buffer.from(req.headers.get('x-notice-signature') || '', 'base64');
    if (body.length > 1800 || signature.length !== 64 || !verify(null, Buffer.from(body), publicKey, signature))
        return new Response(null, {status: 403});
    const { at, refs } = JSON.parse(body);
    if (!Number.isSafeInteger(at) || Math.abs(Date.now()-at)>120000 || !Array.isArray(refs)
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
