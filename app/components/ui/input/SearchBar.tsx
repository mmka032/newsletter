"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
    keyword: string;
    onChange: (value: string) => void;
}

export const SearchBar = ({ keyword, onChange } : SearchBarProps) => {
    return (
        <div className="border-b-3 border-(--line) px-4 py-5 sm:px-11 sm:py-7.5">
            <div className="
            w-full
            flex items-center gap-2.5
            bg-(--inputBg)
            text-(--subText)
            text-sm sm:text-base
            px-5 py-4 sm:px-7.5 sm:py-5
            rounded-full
            border-3 border-(--inputBorder)
            shadow-[5px_5px_0px_var(--inputShadow)]
            ">
                {/* icon */}
                <Search size={20} className="text-(--subText)"/>

                {/* Input */}
                <input 
                type="text"
                value={keyword} // 今の入力内容を表示
                onChange={(e) => onChange(e.target.value)}
                placeholder="メールアドレスで検索"
                className="w-full outline-none
                "
                />
            </div>
        </div>
    );
};