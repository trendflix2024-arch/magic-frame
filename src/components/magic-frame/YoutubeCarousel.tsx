"use client";

import { Play, ChevronDown } from "lucide-react";
import { useEffect, useState } from 'react';

function extractId(url: string): string | null {
    if (typeof url !== 'string' || !url) return null;
    const patterns = [
        /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /^([a-zA-Z0-9_-]{11})$/,
    ];
    for (const p of patterns) {
        const m = url.match(p);
        if (m) return m[1];
    }
    return null;
}

export function YoutubeCarousel() {
    const [playing,setPlaying] = useState<number | null>(null);
    const [videos, setVideos] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/magic-frame/youtube')
            .then(r => r.json())
            .then(d => {
                const list = Array.isArray(d.videos) ? d.videos : [];
                // Only the local preview needs a sample when storage is not configured.
                setVideos(process.env.NODE_ENV === 'development' && !list.length ? ['iS7IxtEFdq0'] : list);
            })
            .catch(() => setVideos([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading || videos.length === 0) return null;

    const ids = videos.map(extractId).filter(Boolean) as string[];
    if (ids.length === 0) return null;

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {ids.map((id,i) => (
                <div key={id+'-'+i} className="border-b border-slate-100 last:border-0">
                    <button type="button" aria-expanded={playing===i} onClick={event=>{
                        const opening = playing !== i;
                        const row = event.currentTarget;
                        setPlaying(opening ? i : null);
                        if (opening) requestAnimationFrame(() => row.scrollIntoView({block:'start'}));
                    }}
                        style={{scrollMarginTop:64}}
                        className="flex w-full items-center gap-3 p-3 text-left hover:bg-slate-50">
                        <span className="relative grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-700">
                            <img src={'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'} alt="" className="absolute inset-0 h-full w-full object-cover opacity-85"/>
                            <span className="relative grid size-8 place-items-center rounded-full bg-black/65 text-white"><Play size={15} fill="currentColor"/></span>
                        </span>
                        <span className="flex-1 text-base font-semibold text-slate-800">
                            {playing===i?'영상 접기':'매직액자 쇼츠 보기'}{ids.length>1?' '+(i+1):''}
                        </span>
                        <ChevronDown size={18} className={playing===i?'rotate-180':''}/>
                    </button>
                    {playing===i&&<iframe
                        className="mx-auto mb-3 aspect-[9/16] w-full max-w-[270px] rounded-xl bg-black"
                        src={'https://www.youtube.com/embed/'+id+'?rel=0&playsinline=1&autoplay=1'}
                        title={'매직액자 쇼츠 '+(i+1)}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>}
                </div>
            ))}
        </div>
    );
}
