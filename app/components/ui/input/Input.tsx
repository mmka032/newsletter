"use client";

interface InputProps {
    email: string;
    setEmail: (value: string) => void;
}

export const Input = ({ email, setEmail}: InputProps) => {
    return (
        <input type="email"  // type="email": ブラウザがメール形式のバリデーションをしてくれる（@ の有無など）。
                placeholder="your@example.com"

                // value と onChange：これが「制御された入力（controlled input）」のパターン。
                // 状態（email）と入力の値が同期していて、React側で値を管理している。
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required //何もない状態では送信できないようにする 
                className="
                w-full 
                bg-(--inputBg)
                text-(--subText)
                text-sm sm:text-lg
                px-5 py-4 sm:px-7.5 sm:py-5
                rounded-full
                border-3 border-(--inputBorder)
                shadow-[5px_5px_0px_var(--inputShadow)]
                focus:outline-none 
                "
                // focus:outline-none → 選択時のアウトライン（青い線）削除
                />
            );
        }