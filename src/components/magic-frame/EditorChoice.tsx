import { ChevronRight, ImageIcon } from 'lucide-react';
import { YoutubeCarousel } from './YoutubeCarousel';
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
            <p>사진을 고른 뒤 문구도 넣을 수 있어요.</p>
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
                <span><b className="block text-base">사진 편지부터 90년대 필름까지</b>디자인 10종 무료로 미리 보기</span>
                <span className="flex items-center text-sm font-semibold">+4,900원<ChevronRight size={16}/></span>
            </button>
            <button type="button" className={styles.gallery} onClick={()=>onChoose('gallery')}>
                <ImageIcon size={18}/>{toolTitles.gallery} · 4분할, 9분할 외 66가지<ChevronRight size={16}/>
            </button>
            <YoutubeCarousel/>
        </section>
    );
}
