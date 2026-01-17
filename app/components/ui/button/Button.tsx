"use client";

import { useState } from "react";


interface ButtonProps {
  label: string;              // importした際に、それぞれ文字を指定できるように。
  disabled?: boolean; 
  type?: "button" | "submit"; // form用 / 通常ボタン用 を切り替えられるようにする
  onClick?: () => void;       // Success画面などで使うため（任意）
}

export const Button = ({ label, disabled, type = "button", onClick }: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      
      // ポチッと感のあるボタン実装 （上側：装飾 下3つ：ポチッと感のあるボタンに実装）
      className="w-full
      bg-(--btn-base)
      text-(--btn-text)
      font-oi text-sm sm:text-xl
      py-4 sm:py-5 mt-5 sm:mt-10
      rounded-full
      shadow-[5px_5px_0px_var(--btn-shadow)]
      border-3 border-(--btn-outline)
      
      transition-all duration-150
      active:shadow-none
      active:translate-y-[5px]
      active:duration-0
      "
    >
      {label}
    </button>
  );
};
