import {designPrice} from '@/lib/design-options';
export async function checkout(canvas:HTMLCanvasElement,buyer:{userId:string;name:string;phone:string},id:string,label:string){
    const clientKey=process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
    if(!clientKey)throw Error('결제 시스템을 준비 중입니다.');
    const image=canvas.toDataURL('image/jpeg',.92);
    if(image.length>3800000)throw Error('사진 용량이 커요. 더 작은 사진으로 시도해 주세요.');
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(image))),b=>b.toString(16).padStart(2,'0')).join('');
    const res=await fetch('/api/magic-frame/design-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({buyer,id,hash})});
    if(!res.ok)throw Error('주문 정보를 확인할 수 없어요. 제출 여부와 로그인 정보를 확인해 주세요.');
    const {orderId}=await res.json();
    const {loadTossPayments}=await import('@tosspayments/tosspayments-sdk');
    const payment=(await loadTossPayments(clientKey)).payment({customerKey:buyer.userId});
    try{sessionStorage.setItem('mf_design',JSON.stringify({image,buyer,id,orderId}))}
    catch{throw Error('브라우저의 임시 저장 공간이 부족해 결제를 시작할 수 없어요.')}
    try{
        await payment.requestPayment({method:'CARD',amount:{currency:'KRW',value:designPrice},orderId,
            orderName:'매직액자 디자인 · '+label,customerName:buyer.name,
            successUrl:location.origin+'/magic-frame/design-result',failUrl:location.origin+'/magic-frame/design-result?cancel=1'});
    }catch{sessionStorage.removeItem('mf_design');throw Error('결제가 취소되었거나 결제창을 열지 못했어요.')}
}
