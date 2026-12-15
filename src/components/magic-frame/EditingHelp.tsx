import { KAKAO_CHANNEL_URL } from '@/lib/magic-frame-config';

export function EditingHelp() {
    return (
        <details className="rounded-xl border border-slate-200 bg-white px-4 text-left font-sans text-sm text-slate-700">
            <summary className="cursor-pointer py-3 font-semibold">사진 꾸미기 맡기기 <span className="ml-1 text-xs text-slate-600">유료 옵션</span></summary>
            <div className="space-y-3 pb-4 leading-relaxed break-keep">
                <p>반려동물 사진을 동화책 표지처럼, 커플 사진을 영화 포스터처럼 꾸미고 싶으세요?</p>
                <p>AI를 활용한 맞춤 편집은 액자 가격에 포함되지 않아요. 원하는 스타일과 사진 장수를 알려주시면 추가 비용과 작업 기간을 안내해 드려요.</p>
                <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-indigo-700 underline underline-offset-4">카카오톡으로 편집 견적 문의 ↗</a>
                <p className="text-xs text-slate-500">선택한 사진은 상담창에 자동으로 전송되지 않아요.</p>
            </div>
        </details>
    );
}
