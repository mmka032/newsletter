"use client";

import { Sun, Moon } from "lucide-react"
import { useThemeStore } from "@/app/store/useThemeStore"

// 1.IconProps でボタンサイズとアイコンサイズを受け取れるように（アイコン設定）
interface IconProps {
    size?: number;
    iconsize?: number;
}

// テーマ切り替えボタンコンポーネント（変数）実装
export const ThemeToggleButton = ({
    size = 48,
    iconsize = 18,
}: IconProps) => {

    // Zustand のテーマ状態と、テーマ切り替え関数を取得
    const { theme, toggleTheme } = useThemeStore()

    // UI作成
    return (
        <button
            onClick={toggleTheme} // クリックするとテーマが変わる
            className="
            flex items-center justify-center 
            rounded-full border-3 border-global-deco 
            text-global-deco
            "
            
            // props で受け取ったサイズを適用
            style={{
                width: size,
                height: size,
            }}
        >
            {/* ダークの場合 → Sun を表示 ライトの場合 → Moon を表示 */}
            {theme === "light" ? (
                <Sun size={iconsize}/>
            ) : (
                <Moon size={iconsize}/>
            )}
        </button>
    )
}