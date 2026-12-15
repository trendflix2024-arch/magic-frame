'use client';
import {useEffect,useRef,useState} from 'react';
import {designs,designPrice} from '@/lib/design-options';
import {ensureJpeg} from '@/lib/heic-convert';
import {paint} from './design-draw';
import {StyleSuggestion} from './StyleSuggestion';
import {EditingHelp} from './EditingHelp';

const center={x:.5,y:.5,zoom:1};
type Buyer={name:string;userId:string;phone:string};
export function DesignStudio({session}:{session?:Buyer|null}){
    const [index,select]=useState(0);
    const [id,label,heading,body]=designs[index];
    const [title,setTitle]=useState<string>(),[message,setMessage]=useState<string>();
    const [photo,setPhoto]=useState<HTMLImageElement>(),[samples,setSamples]=useState<HTMLImageElement[]>([]);
    const [crop,setCrop]=useState(center),[fits,setFits]=useState(false);
    const [review,setReview]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
    const canvas=useRef<HTMLCanvasElement>(null);
    const strip=useRef<HTMLDivElement>(null);
    const current=photo||samples[index];
    useEffect(()=>{
        const sheets=['gifts','scenes','events'].map(name=>{const img=new Image();img.src='/frame-'+name+'.png';return img});
        Promise.all([...sheets.map(img=>img.decode()),document.fonts.ready,...['400 70px "Nanum Pen Script"','700 70px "Gowun Batang"','700 70px EditorShop'].map(f=>document.fonts.load(f,'사진').catch(()=>[]))])
            .then(()=>setSamples([0,0,1,0,0,0,0,1,1,2].map(i=>sheets[i]))).catch(()=>setError('예시를 불러오지 못했어요. 내 사진을 선택해 주세요.'));
    },[]);
    useEffect(()=>{
        if(current&&canvas.current)setFits(paint(canvas.current,current,id,title??heading,message??body,crop,!photo));
    },[current,id,title,message,crop,photo,heading,body]);
    useEffect(()=>{
        if(current)strip.current?.querySelectorAll('canvas').forEach((c,i)=>{
            const [style,,t,m]=designs[i];
            paint(c,photo||samples[i],style,t,m,center,!photo);
        });
    },[current,photo,review,samples]);
    async function choose(file:File){
        setError('');setBusy(true);
        let url='';
        try{
            url=URL.createObjectURL(await ensureJpeg(file));
            const img=new Image();img.src=url;await img.decode();setPhoto(img);setCrop(center);
        }catch{setError('사진을 열지 못했어요. 다른 사진을 골라 주세요.')}
        finally{if(url)URL.revokeObjectURL(url);setBusy(false)}
    }
    const price=designPrice.toLocaleString('ko-KR')+'원';
    const canOrder=!!session&&process.env.NEXT_PUBLIC_MF_DESIGN_CHECKOUT==='true';
    const button='block w-full rounded-xl bg-[#463327] py-3.5 text-center font-bold text-white disabled:opacity-40';
    async function pay(){
        if(!session||!photo||!fits||!canvas.current||busy)return;
        setBusy(true);setError('');
        try{
            const {checkout}=await import('./design-checkout');
            await checkout(canvas.current,session,id,label);
        }catch(e){setError(e instanceof Error?e.message:'결제창을 열지 못했어요.')}
        finally{setBusy(false)}
    }
    return <section className="mx-auto max-w-lg space-y-4 text-slate-800 break-keep">
        <div className="text-center"><h2 className="text-xl font-bold">{review?'마지막으로 확인해 주세요':label}</h2>
            <p className="mt-1 text-sm text-slate-600">{canOrder?<>사진과 문구는 자유롭게 바꿔 보세요.<br/>이 디자인으로 제작하면 {price}이 추가돼요.</>:<>내 사진과 문구로 바꿔 볼 수 있어요.<br/>지금은 체험만 가능해요. 제작 주문은 준비 중이에요.</>}</p></div>
        <div className="relative mx-auto w-[64%] max-w-[265px] border-[7px] border-white shadow-lg">
            <canvas width={1500} height={2000} ref={canvas} aria-label={label+' 미리보기'} className="block w-full"/>
            {!photo&&<span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-1 text-xs text-white">예시 사진</span>}
        </div>
        {!fits&&current&&<p role="alert" className="text-center text-sm text-red-700">문구가 다 들어가지 않아요. 글이나 줄 수를 줄여 주세요.</p>}
        {!review?<><div ref={strip} className="grid grid-cols-5 gap-x-1 gap-y-3 pt-2">
            {designs.map(([key,name],i)=><button key={key} onClick={()=>select(i)} aria-pressed={i===index}
                className="text-xs font-medium tracking-tight aria-pressed:font-bold aria-pressed:text-[#994620]">
                <canvas aria-hidden width={120} height={160} className={'mx-auto mb-1.5 w-[85%] rounded-sm '+(i===index?'ring-2 ring-offset-2 ring-[#994620]':'')}/>{name}</button>)}
        </div>
        <label className={button+' relative cursor-pointer focus-within:ring-2 focus-within:ring-indigo-500'}>{busy?'불러오는 중…':photo?'다른 사진 선택':'내 사진으로 보기'}
            <input className="absolute inset-0 w-full cursor-pointer opacity-0" type="file" accept="image/*,.heic,.heif" disabled={busy}
                onChange={e=>{const f=e.target.files?.[0];e.target.value='';if(f)void choose(f)}}/></label>
        {photo&&<details><summary className="cursor-pointer text-sm font-semibold">사진 크기와 위치 조절</summary>
            {(['zoom','x','y'] as const).map((key,i)=><label key={key} className="mt-3 flex gap-4 text-sm">{['확대','좌우','상하'][i]}<input type="range" min={i?0:1} max={i?1:3} step=".01" className="grow" value={crop[key]} onChange={e=>setCrop({...crop,[key]:Number(e.target.value)})}/></label>)}</details>}
        <label className="block text-sm font-medium">제목<input className="mt-1 w-full rounded-xl border p-3 text-base" maxLength={40} value={title??heading} onChange={e=>setTitle(e.target.value)}/></label>
        <label className="block text-sm font-medium">문구<textarea className="mt-1 w-full rounded-xl border p-3 text-base" rows={3} maxLength={200} value={message??body} onChange={e=>setMessage(e.target.value)}/></label>
        <button className="text-sm underline" onClick={()=>{setTitle(undefined);setMessage(undefined)}}>예시 문구로 되돌리기</button>
        <button className={button} disabled={!photo||busy||!fits} onClick={()=>{setReview(true);window.scrollTo(0,0)}}>최종 모습 확인하기</button></>:<>
        {canOrder?<><p className="text-sm text-center">사진 위치와 맞춤법을 확인해 주세요.<br/>이대로 제작하며 별도 시안이나 수정은 포함되지 않아요.</p>
            <button className={button} disabled={busy} onClick={pay}>{busy?'결제 준비 중…':price+' 결제하고 사진 제출하기'}</button></>:
            <p className="rounded-xl bg-amber-50 p-3 text-center text-sm">{session?'실제 액자에 넣을 사진은 ‘다시 선택’에서 한 장 또는 여러 장을 골라 등록해 주세요.':'체험용 화면이라 사진은 제출되지 않아요.'}</p>}
        <button className="w-full py-2 underline" disabled={busy} onClick={()=>setReview(false)}>다시 편집하기</button></>}
        {error&&<p role="alert" className="text-red-700">{error}</p>}
        <EditingHelp/><StyleSuggestion/>
    </section>
}
