'use client';
import {useRef,useEffect,useState} from 'react';
import {KAKAO_CHANNEL_URL} from '@/lib/magic-frame-config';
export default function DesignResult(){
    const started=useRef(false);
    const [error,setError]=useState('');
    useEffect(()=>{
        if(started.current)return;
        started.current=true;
        async function confirm(){
            const q=new URLSearchParams(location.search);
            if(q.has('cancel')){
                sessionStorage.removeItem('mf_design');
                setError('결제가 취소되었거나 완료되지 않았어요.');
                return;
            }
            const draft=JSON.parse(sessionStorage.getItem('mf_design')||'null');
            if(!draft||draft.orderId!==q.get('orderId')||!q.get('paymentKey'))throw Error();
            const response=await fetch('/api/magic-frame/design-order',{method:'POST',headers:{'Content-Type':'application/json'},
                body:JSON.stringify({...draft,amount:Number(q.get('amount')),paymentKey:q.get('paymentKey')})});
            const result=await response.json();
            if(!response.ok||!result.imageUrl)throw Error();
            sessionStorage.setItem('magic_frame_result',JSON.stringify({name:draft.buyer.name,imageUrl:result.imageUrl}));
            sessionStorage.removeItem('mf_design');
            location.replace('/magic-frame/complete');
        }
        confirm().catch(()=>setError('제출 완료를 확인하지 못했어요. 다시 결제하지 마시고 이 창에서 재확인하거나 문의해 주세요.'));
    },[]);
    return <main className="mx-auto max-w-md p-8 text-center space-y-5 break-keep">
        <p role="status">{error||'결제 확인 후 사진을 제출하고 있어요. 이 창을 닫지 마세요.'}</p>
        {error&&(error.startsWith('결제가')?<a className="block underline" href="/magic-frame/edit">편집으로 돌아가기</a>:
            <><button className="underline" onClick={()=>location.reload()}>같은 주문 다시 확인</button>
            <a href={KAKAO_CHANNEL_URL} className="block underline" rel="noreferrer" target="_blank">카카오톡 문의</a></>)}
    </main>
}
