import { premiumPrice } from '@/lib/design-options';
import { KAKAO_CHANNEL_URL } from '@/lib/magic-frame-config';

export function EditingHelp() {
    return (
        <details className="rounded-xl border border-slate-200 bg-white px-4 text-left font-sans text-sm text-slate-700">
            <summary className="cursor-pointer py-3 font-semibold">맞춤 편집 맡기기 <span className="ml-1 text-xs text-slate-600">+{premiumPrice.toLocaleString("ko-KR")}원</span></summary>
            <div className="space-y-3 pb-4 leading-relaxed break-keep">
                <p>반려동물 사진을 동화책 표지처럼, 커플 사진을 영화 포스터처럼 꾸미고 싶으세요?</p>
                <p>AI를 활용해 맞춤 시안 1개를 만들고, 문구나 색상 등 부분 수정 1회까지 해 드려요. 스타일 변경이나 추가 수정은 비용을 먼저 안내드려요.</p>
                <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-indigo-700 underline underline-offset-4">카카오톡으로 맞춤 편집 상담 ↗</a>
                <p className="text-xs text-slate-500">선택한 사진은 상담창에 자동으로 전송되지 않아요.</p>
            </div>
        </details>
    );
}
