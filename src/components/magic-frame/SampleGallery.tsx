"use client";

import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Print, featured, events } from '@/app/magic-frame/market/FramePrint';
import { ideas, categories } from '@/app/magic-frame/market/ideas';
import frame from '@/app/magic-frame/market/market.module.css';
import { Gallery } from './Gallery';
import s from './SampleGallery.module.css';

const layouts = [
    {id:-4, title:'4분할', tip:'네 장을 두 줄로 배치했어요. 같은 자리에서 달라지는 표정을 담아보세요.'},
    {id:-9, title:'9분할', tip:'아홉 장을 세 줄로 배치했어요. 반려동물의 일상을 한 장씩 모아보세요.'},
];
const samples = ideas.map((idea,id)=>({...idea,id}));
type Sample = {id:number; title:string; tip:string};
function Artwork({id}:{id:number}) {
    const idea=ideas[id];
    return <span className={s.frame} aria-hidden="true">
        <span className={frame.print}>
            {id===-9 ? <img src="/frame-puppy-nine.png" alt="" className={s.nine}/> :
             id===-4 ? <Print id={54}/> :
             featured.includes(id) ? <Print id={id}/> :
             <span className={s.poster} data-theme={categories.indexOf(idea.group)%6}>
                <span>{idea.title}</span>
                <strong>{idea.line}</strong>
                <svg viewBox="0 0 120 52" aria-hidden="true">
                    <circle cx={id%2?82:35} cy="19" r="11" fill="currentColor" opacity=".38"/>
                    <path d="M0 37 Q25 8 60 33 T120 31 V52 H0Z" fill="currentColor" opacity=".15"/>
                    <path d="M0 49 Q48 46 70 29 T120 24 V52 H0Z" fill="currentColor" opacity=".3"/>
                </svg>
             </span>}
        </span>
    </span>;
}

export function SampleGallery({isAdmin}:{isAdmin:boolean}) {
    const [archive,setArchive]=useState(false);
    const [category,setCategory]=useState('');
    const [query,setQuery]=useState('');
    const [active,setActive]=useState<Sample|null>(null);
    const dialog=useRef<HTMLDialogElement>(null);
    const matches=samples.filter(v=>(!category||category===v.group)&&[v.title,v.group,v.line,v.tip].join(' ').includes(query.trim()));
    function card(v:Sample) {
        return <button key={v.id} type="button" onClick={()=>{setActive(v);dialog.current?.showModal()}}>
            <Artwork id={v.id}/><strong>{v.title}</strong>
        </button>;
    }
    return <section className={s.gallery}>
        <div className={s.tabs}>
            <button aria-pressed={!archive} onClick={()=>setArchive(false)}>액자 예시</button>
            <button aria-pressed={archive} onClick={()=>setArchive(true)}>등록된 작품</button>
        </div>
        {archive ? <Gallery isAdmin={isAdmin}/> : <>
            <h2>여러 장을 한 액자에</h2>
            <div className={s.layouts}>{layouts.map(card)}</div>
            <h2>상황별 제작 아이디어 <small>{matches.length}가지</small></h2>
            <p>사진과 문구 시안을 눌러 크게 보세요. 일부 사진은 AI로 만들었어요.</p>
            <div className={s.filters}>
                <select aria-label="분야" value={category} onChange={e=>setCategory(e.target.value)}>
                    <option value="">전체 분야</option>
                    {categories.map(c=><option key={c}>{c}</option>)}
                </select>
                <input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label="예시 검색" placeholder="졸업, 반려동물, 개업…"/>
            </div>
            {categories.map(c=>{
                const rows=matches.filter(v=>v.group===c);
                return rows.length>0&&<section key={c}>
                    <h3>{c}</h3>
                    <div className={s.grid}>{rows.map(card)}</div>
                </section>;
            })}
            {!matches.length&&<button className={s.reset} onClick={()=>{setCategory('');setQuery('')}}>검색 결과가 없어요. 전체 보기 →</button>}
        </>}
        <dialog className={s.modal} ref={dialog} aria-labelledby="sample-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
            {active&&<div>
                <button onClick={()=>dialog.current?.close()} aria-label="닫기"><X/></button>
                <Artwork id={active.id}/>
                <h2 id="sample-title">{active.title}</h2>
                <p>{active.id>=0&&ideas[active.id].image===undefined&&!(active.id in events)?'문구 시안':'사진 예시'}</p>
                <p>{active.tip}</p>
            </div>}
        </dialog>
    </section>;
}
