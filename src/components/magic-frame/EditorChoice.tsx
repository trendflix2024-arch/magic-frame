import { ChevronRight, ImageIcon } from 'lucide-react';
import { YoutubeCarousel } from './YoutubeCarousel';
import { EditingHelp } from './EditingHelp';
import { StyleSuggestion } from './StyleSuggestion';
import styles from './EditorChoice.module.css';

export const toolTitles = {
    crop: '사진 한 장 넣기',
    collage: '여러 장 모아 넣기',
    design: '디자인으로 꾸미기',
    gallery: '완성 예시 보기',
};

export function EditorChoice({ onChoose }: { onChoose: (tool: keyof typeof toolTitles) => void }) {
    return (
        <section className={styles.choice}>
            <h1>액자에 사진을 몇 장 넣을까요?</h1>
            <p>한 장 또는 여러 장에 문구까지 무료로 넣어요.</p>
            <div className={styles.options}>
                {(['crop','collage'] as const).map(tool => (
                    <button type="button" key={tool} onClick={() => onChoose(tool)}>
                        <span aria-hidden="true" className={styles.frame}>
                            <span className={styles.print} data-layout={tool}/>
                        </span>
                        <strong>{toolTitles[tool]} <ChevronRight size={16}/></strong>
                        <span>{tool==='crop'?'한 장을 크게 담아요':'최대 9장까지 담아요'}</span>
                    </button>
                ))}
            </div>

            <div className="mt-2"><EditingHelp /></div>
            <div className="mt-3 flex items-center justify-between px-3 text-sm text-slate-600"><span>스타일 골라 직접 꾸미기</span><b>준비 중</b></div>
            <StyleSuggestion />
            <button type="button" className={styles.gallery} onClick={()=>onChoose('gallery')}>
                <ImageIcon size={18}/>{toolTitles.gallery} · 4분할, 9분할 외 66가지<ChevronRight size={16}/>
            </button>
            <YoutubeCarousel/>
        </section>
    );
}
