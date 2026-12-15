"use client";
import {useState} from 'react';
import {adminFetch} from '@/lib/admin-token';

export function StyleSuggestion(){
    const [value,setValue]=useState('');
    const [status,setStatus]=useState('');
    const [pending,setPending]=useState(false);
    return <details className="my-4 rounded-xl bg-white border border-slate-200 px-4 text-left text-sm text-slate-700">
        <summary className="cursor-pointer py-4 font-semibold">원하는 스타일을 건의해 주세요</summary>
        <p className="!mt-0 !text-sm">새 디자인을 만들 때 참고할게요. 무료 제안이며 주문이나 제작 신청으로 접수되지 않아요.</p>
        <textarea aria-label="원하는 스타일" className="mt-3 w-full rounded-lg border p-3 text-base" rows={3}
            placeholder="예) 부모님 결혼사진을 옛날 영화 포스터처럼 꾸미고 싶어요." maxLength={300} value={value}
            disabled={pending} onChange={e=>{setValue(e.target.value);setStatus('')}}/>
        <div className="flex items-center justify-between py-2 text-xs text-slate-500"><span>연락처 등 개인정보는 빼주세요.</span>{value.length}/300</div>
        <button disabled={!value.trim()||pending} className="mb-3 rounded-lg bg-slate-800 px-4 py-2.5 text-white disabled:opacity-40"
            onClick={async()=>{
                setPending(true);
                try{
                    const res=await fetch('/api/magic-frame/style-suggestions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:value.trim()})});
                    if(!res.ok)throw Error();
                    setStatus('제안해 주셔서 고맙습니다.');setValue('');
                }catch{setStatus('저장하지 못했어요. 잠시 후 다시 시도해 주세요.')}
                finally{setPending(false)}
            }}>{pending?'저장 중…':'스타일 제안 보내기'}</button>
        <div role="status" className="pb-2">{status}</div>
    </details>
}
export function SuggestionInbox(){
    const [items,setItems]=useState<{date:string;text:string}[]>([]);
    const [status,setStatus]=useState('');
    return <section className="my-4 rounded-xl border bg-white p-4">
        <button className="font-bold text-indigo-700" onClick={async()=>{
            setStatus('불러오는 중…');
            try{
                const res=await adminFetch('/api/magic-frame/style-suggestions');
                if(!res.ok)throw Error();
                const list=await res.json();setItems(list);setStatus(list.length?'최근 제안 '+list.length+'건':'등록된 제안이 없습니다.');
            }catch{setStatus('제안을 불러오지 못했습니다.')}
        }}>고객 스타일 제안 확인하기</button>
        <p role="status" className="my-2 text-sm">{status}</p>
        {items.map((v,i)=><div key={i} className="border-t py-3 break-words whitespace-pre-wrap"><time className="block text-xs text-slate-500">{new Date(v.date).toLocaleString('ko-KR')}</time>{v.text}</div>)}
    </section>
}
