"use client";
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Power, X, Users, ShoppingBag, Sun, CalendarDays } from 'lucide-react';
import { MagicFrameLayout } from '@/components/magic-frame/MagicFrameLayout';
import { ideas, categories } from './ideas';
import s from './market.module.css';

const colors = ['자연빛','따뜻한 빛','하얀 빛'];
const featured = [0,64,54,55,6,60,12,18,36,42,13,9,58,19,48,61,41];
const events:Record<number,number>={42:0,13:1,9:2,58:3};
const shortcuts=[64,54,55,6];
function Print({id}:{id:number}){
    const {image,line}=ideas[id];
    if(image===4)return <span className={s.sunflower}/>;
    if(id===19)return <span className={s.verse}><b>†</b>항상 기뻐하라<small>데살로니가전서 5:16</small></span>;
    if(id===48)return <span className={s.dawn}>하루에<br/>한 걸음씩</span>;
    if(id===61)return <span className={s.letter}>너에게<br/><br/>늘 내 편이 되어줘서<br/>고마워.<br/>이번엔 내가 네 곁에<br/>있을게.<br/><br/>언제나 네 편이</span>;
    const slot=events[id]??(image!==undefined&&image>4?image-5:image??0);
    const sheet=id in events?'events':image!==undefined&&image>4?'gifts':'scenes';
    return <><span className={s.photo} style={{backgroundImage:'url(/frame-'+sheet+'.png)',backgroundPosition:['0 0','100% 0','0 100%','100% 100%'][slot]}}/>
        {id===64?<span className={s.memory}>보리야,<br/>함께 걸어줘서 고마워.</span>:![0,41,54].includes(id)&&<span className={s.vow}>{line}</span>}</>;
}
export default function MarketLanding() {
    const [index,setIndex]=useState(0);
    const [on,setOn]=useState(false);
    const [wood,setWood]=useState(false);
    const [tone,setTone]=useState(0);
    const [light,setLight]=useState(85);
    const [usb,setUsb]=useState(false);

    const [selected,setSelected]=useState<number|null>(null);
    const [query,setQuery]=useState('');
    const [group,setGroup]=useState(false);
    const [shared,setShared]=useState('');
    const dialog=useRef<HTMLDialogElement>(null);
    const timer=useRef<number>();
    const held=useRef(false);
    const direction=useRef(-1);
    const item=ideas[index];
    const lit=on;
    function stop(){window.clearTimeout(timer.current)}
    useEffect(()=>{
        const id=new URLSearchParams(location.search).get('idea');
        if(id && /^\d+$/.test(id)&&featured.includes(Number(id))){setIndex(Number(id));setOn(true)}
        return stop;
    },[]);
    function select(i:number){
        setIndex(i);setOn(true);setShared('');dialog.current?.close();
    }
    function next(step:number){
        const pos=featured.indexOf(index);
        select(pos<0?(index+step+ideas.length)%ideas.length:featured[(pos+step+featured.length)%featured.length]);
    }
    function start(){
        stop();held.current=false;
        if(!lit)return;
        function tick(){
            held.current=true;
            setLight(value=>Math.min(100,Math.max(20,value+direction.current*3)));
            timer.current=window.setTimeout(tick,65);
        }
        direction.current=light<=25?1:light>=95?-1:direction.current;
        timer.current=window.setTimeout(tick,400);
    }
    function release(){
        stop();
        if(held.current)direction.current*=-1;
    }
    function press(){

        if(!on){setOn(true);setTone(0)}
        else if(tone===2)setOn(false);
        else setTone(tone+1);
    }
    function open(isGroup:boolean){
        setGroup(isGroup);setSelected(null);setQuery('');dialog.current?.showModal();
        if(dialog.current)dialog.current.scrollTop=0;
    }
    async function share(){
        const url=location.origin+'/magic-frame/market?idea='+index;
        try{
            if(navigator.share)await navigator.share({title:item.title+' 매직액자',url});
            else{await navigator.clipboard.writeText(url);setShared('링크를 복사했어요.')}
        }catch(e){if((e as Error).name!=='AbortError')setShared(url)}
    }
    const results=ideas.map((v,i)=>({...v,i})).filter(v=>[v.title,v.tip,v.group,v.line].join(' ').includes(query.trim()));
    const first=group?['기업·기관','팬 굿즈·행사','학교·학원','태권도·스포츠','교회·모임']:['편지·감사','팬 굿즈·행사','결혼·가족','연인·친구'];
    const groups=[...first,...categories.filter(c=>!first.includes(c))];
    const quote='/showroom.html?idea='+encodeURIComponent(item.title)+'#business';
    return <MagicFrameLayout hideFooter>
        <main className={s.page}>
            <h1>{index===64?'보고 싶은 날, 불을 켜면':'거울을 켜면, 사진이 돼요'}</h1>
            <div className={s.finish}>{['화이트','우드'].map((label,i)=><button key={label} aria-pressed={wood===!!i} onClick={()=>setWood(!!i)}>{label}</button>)}</div>
            <div className={s.stage}>
                <button aria-label="이전 제작 예시" onClick={()=>next(-1)}><ChevronLeft/></button>
                <button className={s.frame} data-wood={wood} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--glint',((e.clientX-r.left)/r.width*100)+'%')}} aria-label={lit?'거울로 전환':'사진 켜기'} aria-pressed={lit} onClick={()=>setOn(!on)}>
                    {!lit&&<span className={s.reflection} aria-hidden="true"/>}
                    <span className={s.print} style={{opacity:lit?1:0,filter:'brightness('+(0.34+light*0.008)+')'}}>
                        <Print id={index}/>
                        <span className={s.tint} data-tone={tone}/>
                    </span>
                </button>
                <button aria-label="다음 제작 예시" onClick={()=>next(1)}><ChevronRight/></button>
            </div>
            <div className={s.control}>
                <button className={s.switch} aria-pressed={!usb} onClick={()=>setUsb(false)}>충전형<small>충전 후 무선 사용</small></button>
                <button className={s.power} aria-label="조명 켜기, 색 변경, 끄기. 길게 눌러 밝기 조절" data-lit={lit}
                    onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);start()}} onPointerUp={release} onPointerCancel={stop} onLostPointerCapture={stop}
                    onContextMenu={e=>e.preventDefault()} onClick={e=>{if(!held.current||!e.detail)press();held.current=false}}><Power size={19}/></button>
                <button className={s.switch} aria-pressed={usb} onClick={()=>setUsb(true)}>USB형<small>전원 연결 필수</small></button>
            </div>
            <p className={s.status} aria-live="polite">{!lit?'거울이나 전원 버튼을 눌러보세요':colors[tone]+'  ·  짧게 눌러 3색 전환, 길게 눌러 밝기 조절'}</p>
            <label className={s.range} style={{visibility:lit?'visible':'hidden'}}><Sun size={15}/><input aria-label="밝기" type="range" min="20" max="100" value={light} onChange={e=>setLight(Number(e.target.value))}/>{light}%</label>
            <div className={s.examples}>
                <div className={s.picks}>{shortcuts.map(i=><button key={i} aria-pressed={lit&&index===i} onClick={()=>select(i)}><span><Print id={i}/></span>{ideas[i].title}</button>)}</div>
                <button onClick={()=>open(false)}><span>그 밖에 어떻게 쓰일까요?</span><span>활용법 한눈에 보기 →</span></button>
                {lit&&<div className={s.detail}>
                    <div><b>{item.title}</b><button onClick={share}>이 예시 공유</button><a href={quote} target="_blank" rel="noopener noreferrer">제작 문의 ↗</a></div>
                    {shared&&<small role="status">{shared}</small>}
                </div>}
            </div>
            <div className={s.actions}>
                <Link className={s.primary} href="/magic-frame/market-login"><ShoppingBag size={17}/>구매자 로그인 <ArrowRight size={16}/></Link>
                <button className={s.bulk} onClick={()=>open(true)}>
                    <span className={s.secondary}><Users size={19}/><span>단체·기관 고객<small>학교·도장·교회·기업 행사·팬 굿즈</small></span><ChevronRight size={18}/></span>
                    <span className={s.schedule}><CalendarDays size={16} aria-hidden="true"/><span><b>1,000개 이상</b> 주문은 행사일 기준 15~30일 전 사전 상담을 권장합니다.</span></span>
                </button>
                <Link href="/magic-frame/preview" className={s.try}>사진 편집 먼저 해보기 →</Link>
            </div>
            <dialog ref={dialog} aria-labelledby="idea-heading" className={s.sheet}>
                <div className={s.title}><h2 id="idea-heading">{group?'단체·기관 고객':'액자, 어떻게 쓰일까요?'}</h2><button aria-label="닫기" onClick={()=>dialog.current?.close()}><X size={21}/></button></div>
                {group&&<div className={s.group}>
                    <b>대량 제작 일정 안내</b>
                    <p>1,000개 이상 주문은 원활한 제작을 위해 행사일 기준 15~30일 전 사전 상담을 권장합니다.</p>
                    <Link href="/magic-frame/market-login">주문자 로그인 · 사진 등록 <ArrowRight size={16}/></Link>
                    <small>주문에 등록한 성함과 연락처로 확인해 주세요.</small>
                    <a href="/showroom.html#business" target="_blank" rel="noopener noreferrer">단체 제작 안내 및 견적 문의 ↗</a>
                </div>}
                <p>밑줄을 누르면 액자에, 나머지는 글로 보여드려요.</p>
                <input type="search" aria-label="활용법 검색" value={query} placeholder="반려동물, 졸업, 태권도, 개업…" onChange={e=>{setQuery(e.target.value);setSelected(null)}}/>
                {groups.map(c=>{
                    const list=results.filter(v=>v.group===c);
                    if(!list.length)return null;
                    const detail=list.find(v=>v.i===selected);
                    return <section key={c} className={s.category}>
                        <h3>{c}</h3>
                        <div>{list.map(v=><button key={v.i} data-preview={featured.includes(v.i)} aria-expanded={selected===v.i}
                            onClick={()=>featured.includes(v.i)?select(v.i):setSelected(selected===v.i?null:v.i)}>{v.title}</button>)}</div>
                        {detail&&<p>{detail.tip} <a href={'/showroom.html?idea='+encodeURIComponent(detail.title)+'#business'} target="_blank" rel="noopener noreferrer">제작 문의 ↗</a></p>}
                    </section>
                })}
                {!results.length&&<button className={s.row} onClick={()=>setQuery('')}>검색 결과가 없어요. 전체 보기 →</button>}
                <small>액자 미리보기는 AI 사진과 예시 문구로 구성했습니다.</small>
            </dialog>
        </main>
    </MagicFrameLayout>
}
