"use client";

import { useEffect, useState } from "react";
import { Input } from "../input/Input";
import { Button } from "../button/Button";

type SuccessProps = {
  onSuccess: () => void;
};

export const SubscribeForm = ({ onSuccess }: SuccessProps) => {
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  // ローカルストレージ から メールアドレス読み込み
  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  // 入力が変わるたび保存
  useEffect(() => {
    localStorage.setItem("email", email);
  }, [email]);

  async function handelSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("ok");
        setErrorMsg(data.message);
        setEmail("");
        onSuccess(); // ← 成功したら画面切り替え
      } else {
        setStatus("err");
        setErrorMsg(data.message);
      }
    } catch {
      setStatus("err");
      setErrorMsg("通信に失敗しました。インターネット接続をご確認ください。");
    }
  }

  return (
    <form onSubmit={handelSubmit} className="mx-5 my-6 sm:m-11">
      <Input email={email} setEmail={setEmail} />

      {errorMsg && (
        <p className="
            mt-3 sm:mt-4 ml-2 sm:ml-7.5 
            text-xs sm:text-base 
            text-(--error)
            leading-relaxed"
        >
          {errorMsg}
        </p>
      )}

      <Button 
      // JSXでは {} の中は「JavaScript」
      type="submit"
      label={status === "loading" ? "loading..." : "Submit"}
      disabled={status === "loading"}
      />
    </form>
  );
};
