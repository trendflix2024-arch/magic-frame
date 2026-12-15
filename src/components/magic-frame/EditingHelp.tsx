import { premiumPrice } from '@/lib/design-options';
import { KAKAO_CHANNEL_URL } from '@/lib/magic-frame-config';

export function EditingHelp() {
    return (
        <details className="rounded-xl border border-slate-200 bg-white px-4 text-left font-sans text-sm text-slate-700">
            <summary className="cursor-pointer py-3 font-semibold">상담원에게 디자인 맡기기 <span className="ml-1 text-xs text-slate-600">+{premiumPrice.toLocaleString("ko-KR")}원</span></summary>
            <div className="space-y-3 pb-4 leading-relaxed break-keep">
                <p>“엄마 생신인데 이 사진에 편지도 넣고 싶어요.”</p>
                <img src="/letter-consult.jpg" alt="모녀 사진과 한 줄 메모를 수채화 편지 액자로 꾸민 AI 연출 예시" className="w-full rounded-lg" loading="lazy"/>
                <p>누구에게 어떤 마음을 전하고 싶은지 알려 주세요. 상담원이 사진 배치와 문구, 어울리는 분위기를 제안해 드려요. 위 이미지는 AI로 만든 예시예요.</p>
                <p><b>첫 시안 1개와 수정 최대 5회</b>가 포함돼요. 여러 요청을 한 번에 모아 주시면 1회로 계산해요.</p>
                <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-indigo-700 underline underline-offset-4">카카오톡으로 맞춤 편집 상담 ↗</a>
                <p className="text-xs text-slate-500">선택한 사진은 상담창에 자동으로 전송되지 않아요.</p>
            </div>
        </details>
    );
}
