"use client";

import { ReactNode } from "react";

interface LinkButtonProps {
    href: string;
    children: ReactNode;
}

export const LinkButton = ({ href, children }: LinkButtonProps) => {
    return (
        <a
        href={href}
        className="
            w-full sm:w-40
            text-center
            px-6 py-2
            text-sm sm:text-base
            border-2 border-global-line
            rounded-full
            hover:opacity-80
            transition
        "
        >
        {children}
        </a>
    );
};
