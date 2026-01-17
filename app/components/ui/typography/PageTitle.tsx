"use client";

import { ReactNode } from "react";

interface PageTitleProps {
    title: string;
    subtitle?: string;
    children?: ReactNode;
}

export const PageTitle = ({
    title,
    subtitle,
    children,
}: PageTitleProps) => {
    return (
        <div className="text-center py-7 sm:py-10 border-b-3 border-global-line">
            {/* タイトル */}
            <h2 className="font-oi text-2xl sm:text-[40px] text-outline-title mb-2">
            {title}
            </h2>

            {/* サブタイトル */}
            {subtitle && (
            <p className="text-xs sm:text-base text-(--subText)">
                {subtitle}
            </p>
            )}

            {/* 👇 サブタイトルの下にアクション */}
            {children && (
                <div className="mt-2 sm:mt-7 flex justify-center">
                {children}
                </div>
            )}
        </div>
    );
};
