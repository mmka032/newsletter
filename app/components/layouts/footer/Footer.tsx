"use client"

export const Footer = () => {
    return (
        <footer>
            <div className="text-center py-5 sm:py-12.5 border-t-3 border-global-line bg-(--bg)">
                <a href="/">
                    <h1 className="font-oi text-xl sm:text-3xl text-outline-footer pb-2.5">
                        Newsletter
                    </h1>
                </a>
                <p className="text-xs sm:text-sm text-(--subText)">
                    © 2025 All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};