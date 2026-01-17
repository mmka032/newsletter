// 👉「表舞台」担当（クライアント）
"use client";

import { useState } from "react";
import { SearchBar } from "../components/ui/input/SearchBar";
import { SubscriberItem } from "../components/ui/subscriber/SubscriberItem";

interface Subscriber {
    id: string;
    email: string;
    created_at: string;
}

interface Props {
    subscribers: Subscriber[];
}

export default function SubscribersClient({ subscribers }: Props) {
    // 1. 検索キーワードを管理するよ
    const [keyword, setKeyword] = useState("");

    // 2. メールアドレスで絞り込み
    const filteredSubscribers = subscribers.filter((s) =>
        s.email.toLowerCase().includes(keyword.toLowerCase())
    );

    // 3. 画面に表示するところ
    return (
        <>
            {/* 検索バー */}
            <SearchBar keyword={keyword} onChange={setKeyword} />

            {/* 検索結果が0件のとき */}
            {filteredSubscribers.length === 0 && (
                <p
                className="
                    text-center text-(--subText)
                    text-sm sm:text-lg
                    py-10 sm:py-15
                "
                >
                現在、登録者はいらっしゃいません。
                </p>
            )}

            {/* データダウンロード（使うので残す） */}
            {/* <a
                href="/api/subscribers/export"
                className="text-sm px-3 py-1 border rounded bg-purple-500"
            >
            </a> */}

            {/* 一覧表示 */}
            <ul>
                {filteredSubscribers.map((s) => (
                <SubscriberItem
                    key={s.id}
                    email={s.email}
                    createdAt={s.created_at}
                />
                ))}
            </ul>

            {/* ログアウト（使うので残す） */}
            {/* <a
                href="auth/logout"
                className="absolute top-20 inset-y-0 right-0 mr-8 mt-4 text-purple-600 underline"
            >
                ログアウト
            </a> */}
        </>
    );
}
