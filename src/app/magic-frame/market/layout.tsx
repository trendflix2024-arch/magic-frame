import type { Metadata } from 'next';

const title = '매직액자 | 주문 사진 등록';
const description = '거울에 불을 켜면 사진이 나타나요. 액자를 체험하고 주문 사진을 등록하세요.';
const image = {
    url: 'https://magic-frame-flax.vercel.app/magic-share-v1.png',
    width: 1200,
    height: 630,
    alt: '조명을 끈 거울과 조명을 켜서 강아지 사진이 나타난 매직액자',
};

export const metadata: Metadata = {
    title, description,
    openGraph: {
        title, description, type: 'website', locale: 'ko_KR',
        siteName: '매직액자', images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function MarketLayout({ children }: { children: React.ReactNode }) {
    return children;
}
