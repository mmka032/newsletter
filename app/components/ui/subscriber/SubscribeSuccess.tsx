"use client";

import { useEffect } from "react";
import { CheckCircle } from "lucide-react";

type SuccessProps = {
    onReset: () => void;
};

export const SubscribeSuccess = ({ onReset }: SuccessProps) => {

    useEffect(() => {
         // 成功音（鳴らせない環境では自動的に無視される）
        const audio = new Audio("/sounds/success.mp3");
        audio.play().catch(() => {}); // .catch(() => {}) → エラーを出さないための保険

        // 3秒後に フォーム画面へ 戻す
        const timer = setTimeout(() => {
            onReset();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onReset]);

    return (
        <div
            className="
                max-w-150 w-full
                border-3 border-global-line
                rounded-3xl
                shadow-[8px_8px_0px_var(--card)] sm:shadow-[10px_10px_0px_var(--card)]
                flex flex-col items-center justify-center
                px-4 py-7 sm:p-11
                animate-fade-in
            "
            >

            {/* pc時のアイコンサイズ */}
            <CheckCircle
                size={130}
                className="text-(--line) mb-8 hidden sm:block"
            />

            {/* sp時のアイコンサイズ */}
            <CheckCircle
                size={100}
                className="text-(--line) mb-6 sm:mb-8 sm:hidden"
            />

            <h1 className="font-oi text-2xl sm:text-5xl text-(--text) mb-1">
                Success!
            </h1>

            <p className="text-sm sm:text-base text-(--subText) mb-5">
                メールアドレスの登録が完了しました
            </p>

            <p className="text-xs sm:text-sm text-(--subText) opacity-80">
                3秒後にトップへ戻ります…
            </p>
        </div>
    );
};
