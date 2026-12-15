"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Mail, Home, ShoppingBag, Loader2, ExternalLink } from 'lucide-react';
import { MagicFrameLayout } from '@/components/magic-frame/MagicFrameLayout';
import { KAKAO_CHANNEL_URL, SUPPORT_EMAIL, MAGIC_FRAME_PRODUCTS } from '@/lib/magic-frame-config';

export default function MagicFrameComplete() {
    const router = useRouter();
    const [result, setResult] = useState<{ imageUrl: string; name: string } | null>(null);
    const [session, setSession] = useState<{ userId: string; name: string; phone: string } | null>(null);
    const [purchasingProduct, setPurchasingProduct] = useState<string | null>(null);
    const [products, setProducts] = useState<typeof MAGIC_FRAME_PRODUCTS>([]);

    useEffect(() => {
        // Fetch products from DB (fallback to hardcoded)
        fetch('/api/magic-frame/products')
            .then(res => res.json())
            .then(data => setProducts(data.products?.length ? data.products : MAGIC_FRAME_PRODUCTS))
            .catch(() => setProducts(MAGIC_FRAME_PRODUCTS));
    }, []);

    useEffect(() => {
        const raw = sessionStorage.getItem('magic_frame_result');
        if (!raw) {
            router.replace('/magic-frame');
            return;
        }
        try {
            setResult(JSON.parse(raw));
        } catch {
            router.replace('/magic-frame');
        }

        // 세션 정보 (결제에 필요)
        try {
            const rawSession = localStorage.getItem('magic_frame_session');
            if (rawSession) setSession(JSON.parse(rawSession));
        } catch {}
    }, [router]);

    const handleProductPurchase = async (product: typeof MAGIC_FRAME_PRODUCTS[0]) => {
        if (!session) {
            router.push('/magic-frame/market-login');
            return;
        }

        setPurchasingProduct(product.id);
        try {
            const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
            if (!clientKey) {
                alert('결제 시스템을 준비 중입니다. 잠시 후 다시 시도해주세요.');
                return;
            }

            // sessionStorage 유실 대비 localStorage 폴백
            localStorage.setItem('mf_pending_order', session.userId);

            const { loadTossPayments } = await import('@tosspayments/tosspayments-sdk');
            const tossPayments = await loadTossPayments(clientKey);

            const orderId = `mf-${product.id}-${Date.now()}`;
            const payment = tossPayments.payment({ customerKey: session.userId });

            await payment.requestPayment({
                method: 'CARD',
                amount: { currency: 'KRW', value: product.price },
                orderId,
                orderName: `매직액자 ${product.name}`,
                successUrl: `${window.location.origin}/magic-frame/order/success?productId=${product.id}`,
                failUrl: `${window.location.origin}/magic-frame/order/fail`,
                customerName: session.name,
            });
        } catch (err: any) {
            if (err?.code !== 'USER_CANCEL') {
                console.error('Payment error:', err);
                alert('결제 중 오류가 발생했습니다.');
            }
            localStorage.removeItem('mf_pending_order');
        } finally {
            setPurchasingProduct(null);
        }
    };

    if (!result) return null;

    return (
        <MagicFrameLayout>
            <div className="max-w-md mx-auto px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-6"
                >
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 size={40} className="text-emerald-600" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 mb-2">제출이 완료되었습니다!</h1>
                        <p className="text-sm text-slate-500">
                            {result.name}님의 사진이 성공적으로 저장되었습니다.<br />
                            소중한 매직액자를 곧 만나보실 수 있습니다.
                        </p>
                    </div>

                    {/* Preview */}
                    {result.imageUrl && (
                        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                            <img src={result.imageUrl} alt="제출된 사진" className="w-full" />
                        </div>
                    )}

                    <a href="/showroom.html" target="_blank" rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 overflow-hidden rounded-2xl bg-[#fff0de] py-4 pl-[5%] pr-[4%] text-left text-[#38251b] focus-visible:outline-indigo-600">
                        <span className="shrink-0">
                            <img src="/funsmarket.svg" alt="펀스마켓" width="60" height="18" />
                            <span className="mt-2 block text-[15px] font-bold leading-snug tracking-tight min-[360px]:text-[17px]">
                                사진 한 장으로<br />또 뭘 만들 수 있을까?
                            </span>
                            <span className="mt-3 block text-sm font-semibold underline underline-offset-4 group-hover:text-[#a33e11]">
                                펀스마켓 쇼룸 구경하기 ↗<span className="sr-only"> (새 탭)</span>
                            </span>
                        </span>
                        <span className="relative aspect-[1.35] w-[45%] max-w-[175px]">
                            <img src="/gift-1.jpg" alt="포토 조명 펜꽂이"
                                className="absolute left-0 top-0 aspect-square w-[68%] -rotate-6 border-[3px] border-white object-cover shadow-md" />
                            <img src="/gift-2.jpg" alt="냉장고 포토 마그넷"
                                className="absolute bottom-0 right-0 aspect-square w-[53%] rotate-6 border-[3px] border-white object-cover shadow-md" />
                        </span>
                    </a>

                    {/* Contact */}
                    <div className="bg-slate-50 rounded-2xl p-5 space-y-3 text-sm">
                        <p className="text-slate-600 font-medium">사진을 바꾸고 싶으세요? 제작 전인지 먼저 확인해 드릴게요.</p>
                        <div className="flex flex-col gap-2">
                            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#fee500] text-[#381e1f] font-bold rounded-xl hover:bg-yellow-300 transition-colors">
                                <MessageCircle size={16} /> 카카오톡으로 사진 변경 문의
                            </a>
                            <a href={`mailto:${SUPPORT_EMAIL}`}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-white text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
                                <Mail size={16} /> 이메일 문의
                            </a>
                        </div>
                    </div>

                    <button onClick={() => router.push('/magic-frame')}
                        className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 mx-auto transition-colors">
                        <Home size={12} /> 처음으로 돌아가기
                    </button>
                </motion.div>
            </div>
        </MagicFrameLayout>
    );
}
