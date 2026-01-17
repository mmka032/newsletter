"use client";

import { LinkButton } from "./LinkButton";

interface PageTitleActionsProps {
    showDownload?: boolean;
    showLogout?: boolean;
}

export const PageTitleActions = ({
    showDownload = true,
    showLogout = true,
}: PageTitleActionsProps) => {
    return (
        <div
            className="
                flex flex-col sm:flex-row
                items-center
                gap-3 sm:gap-7
                mt-4
            "
            >
            {showDownload && (
                <LinkButton href="/api/subscribers/export">
                ダウンロード
                </LinkButton>
            )}

            {showLogout && (
                <LinkButton href="auth/logout">
                ログアウト
                </LinkButton>
            )}
        </div>
    );
};
