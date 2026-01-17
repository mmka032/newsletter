"use client";

import { useState } from "react";
import { SubscribeForm } from "./components/ui/form/SubscribeForm";
import { PageTitle } from "./components/ui/typography/PageTitle";
import { SubscribeSuccess } from "./components/ui/subscriber/SubscribeSuccess";

export default function Home() {
  // 登録確認
  // false → 失敗（フォームを表示） 
  // true → 成功（成功画面を表示）
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <>
    {/* 状態管理 によって 
        false → 失敗（フォームを表示） 
        true → 成功（成功画面を表示 画面切り替え*/}
      {isSuccess ? (
        <SubscribeSuccess onReset={() => setIsSuccess(false)} />
      ) : (
        <div
          className="
            max-w-150 w-full
            border-3 border-global-line
            rounded-3xl
            shadow-[8px_8px_0px_var(--card)] sm:shadow-[10px_10px_0px_var(--card)]
          "
        >
          <PageTitle
            title="Subscribe"
            subtitle="ゆるふわ新作、いち早くお届け！"
          />

          <SubscribeForm onSuccess={() => setIsSuccess(true)} />
        </div>
      )}
    </>
  );
}
