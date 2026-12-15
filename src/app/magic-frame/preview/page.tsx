"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, X } from 'lucide-react';
import Link from 'next/link';
import { MagicFrameLayout } from '@/components/magic-frame/MagicFrameLayout';
import { CollageMaker } from '@/components/magic-frame/CollageMaker';
import { PhotoCropper } from '@/components/magic-frame/PhotoCropper';
import { SampleGallery } from '@/components/magic-frame/SampleGallery';
import { EditorChoice, toolTitles } from '@/components/magic-frame/EditorChoice';

import { DesignStudio } from '@/components/magic-frame/DesignStudio';
type Tool = keyof typeof toolTitles;

export default function MagicFramePreviewPage() {
    const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleFinalize = (blob: Blob) => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setPreviewUrl(URL.createObjectURL(blob));
        setShowOrderModal(true);
    };



    return (
        <MagicFrameLayout>
            {/* 체험 모드 배너 */}
            <div className="bg-amber-50 border-b border-amber-100 px-4 py-2 text-center">
                <p className="text-xs text-amber-700 font-medium">
                    체험 모드 — 편집 기능을 자유롭게 사용해보세요
                </p>
            </div>

            <AnimatePresence mode="wait">
                {selectedTool === null ? (
                    /* ── 선택 화면 ── */
                    <motion.div
                        key="selection"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="max-w-lg mx-auto px-4 py-6"
                    >
                        <EditorChoice onChoose={setSelectedTool} />
                    </motion.div>
                ) : (
                    /* ── 도구 화면 ── */
                    <motion.div
                        key={selectedTool}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                    >
                        {/* 뒤로가기 */}
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-white">
                            <button
                                onClick={() => setSelectedTool(null)}
                                className="flex items-center gap-1.5 text-sm text-slate-500 font-medium active:text-slate-800 transition-colors min-h-[44px] pr-3"
                            >
                                <ArrowLeft size={16} /> 다시 선택
                            </button>
                            {selectedTool && (
                                <span className="text-sm font-black text-slate-700">{toolTitles[selectedTool]}</span>
                            )}
                        </div>

                        {/* 편집 영역 */}
                        <div className="max-w-5xl mx-auto px-4 py-6">
                            {selectedTool === 'collage' && (
                                <CollageMaker onFinalize={(blob) => handleFinalize(blob)} />
                            )}
                            {selectedTool === 'crop' && (
                                <PhotoCropper onFinalize={(blob) => handleFinalize(blob)} />
                            )}
                            {selectedTool === 'design' && <DesignStudio />}
                            {selectedTool === 'gallery' && (
                                <SampleGallery isAdmin={false} />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 주문 유도 모달 */}
            <AnimatePresence>
                {showOrderModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="relative bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
                        >
                            <button
                                onClick={() => setShowOrderModal(false)}
                                className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors"
                            >
                                <X size={20} />
                            </button>

                            {previewUrl && (
                                <div className="rounded-xl overflow-hidden border border-slate-200 mb-5 shadow-md">
                                    <img src={previewUrl} alt="편집된 사진 미리보기" className="w-full" />
                                </div>
                            )}

                            <div className="text-center space-y-2 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                                    <Sparkles size={22} className="text-white" />
                                </div>
                                <h3 className="text-lg font-black text-slate-800">이렇게 만들어져요!</h3>
                                <p className="text-sm text-slate-500 leading-relaxed break-keep">
                                    실제 주문은 간단한 본인 확인 후<br />바로 진행할 수 있어요
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Link
                                    href="/magic-frame/market-login"
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-base rounded-xl shadow-lg shadow-indigo-300/50 active:scale-[0.98] transition-transform"
                                >
                                    <Sparkles size={16} className="text-white/90" />
                                    주문하러 가기
                                    <ArrowRight size={16} />
                                </Link>
                                <button
                                    onClick={() => setShowOrderModal(false)}
                                    className="w-full py-3 text-slate-400 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors active:scale-[0.98]"
                                >
                                    계속 편집하기
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </MagicFrameLayout>
    );
}
