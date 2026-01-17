"use client";

import { CircleCheckBig, Mail, Clock4 } from "lucide-react";

interface Props {
    email: string;
    createdAt: string;
}

export const SubscriberItem = ({ email, createdAt }: Props) => {
    return (
        <li
        className="
            flex flex-col sm:flex-row
            gap-5 sm:gap-0
            sm:justify-between sm:items-center
            border-b-3 border-global-line
            last:border-b-0
            px-5 sm:px-11
            py-5 sm:py-7.5
        "
        >
        {/* 左：情報 */}
        <div className="space-y-3.5">
            {/* メール */}
            <div className="flex items-center gap-3.5">
            <div
                className="
                w-12 h-12 sm:w-15 sm:h-15
                flex items-center justify-center
                rounded-full
                border-3 border-global-line
                shadow-[3px_3px_0px_var(--card)]
                "
            >
                <Mail size={18} />
            </div>
            <span className="text-sm sm:text-lg break-all">
                {email}
            </span>
            </div>

            {/* 日時 */}
            <div className="flex items-center gap-3.5">
            <div
                className="
                w-12 h-12 sm:w-15 sm:h-15
                flex items-center justify-center
                rounded-full
                border-3 border-global-line
                shadow-[3px_3px_0px_var(--card)]
                "
            >
                <Clock4 size={18} />
            </div>
            <span className="text-sm sm:text-lg">
                {new Date(createdAt).toLocaleString()}
            </span>
            </div>
        </div>

        {/* 右：ステータス */}
        <div
            className="
            self-start sm:self-auto
            flex items-center gap-2
            px-4 py-2
            rounded-full
            border-3 border-global-line
            shadow-[3px_3px_0px_var(--card)]
            text-sm sm:text-base
            "
        >
            <CircleCheckBig size={18} />
            ACTIVE
        </div>
        </li>
    );
};
