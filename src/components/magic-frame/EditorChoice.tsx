import { ChevronRight, ImageIcon } from 'lucide-react';
import { YoutubeCarousel } from './YoutubeCarousel';
import { EditingHelp } from './EditingHelp';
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

            <button type="button" onClick={()=>onChoose('design')} className="flex w-full items-center justify-between rounded-xl bg-[#f7eee6] p-4 text-left text-[#533625]">
                <span><b className="block text-base">스타일 10종 직접 꾸미기 · +4,900원</b>사진과 문구를 직접 넣어요. 지금은 체험만 가능해요.</span>
                <ChevronRight className="shrink-0" size={18}/>
            </button>
            <div className="mt-2"><EditingHelp /></div>
            <button type="button" className={styles.gallery} onClick={()=>onChoose('gallery')}>
                <ImageIcon size={18}/>{toolTitles.gallery} · 4분할, 9분할 외 66가지<ChevronRight size={16}/>
            </button>
            <YoutubeCarousel/>
        </section>
    );
}
