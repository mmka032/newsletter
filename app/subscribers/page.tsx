// 「裏方」担当（サーバー）
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
import { PageTitle } from "../components/ui/typography/PageTitle";
import SubscribersClient from "./SubscribersClient";
import { PageTitleActions } from "../components/ui/button/PageTitleActions";


// 動的な自動キャッシュ削除 （最新データ取得）
export const dynamic = "force-dynamic";

// subscribers関数
export default async function Subscribers() {
    // 1.認証チェック
    const session = await auth0.getSession();
    const user = session?.user as {email? :string}

    if (!user){
        redirect("auth/login?returnTo=/subscribers")
    }
    
    // 2.管理者かどうか判定
    if (user.email !== process.env.ADMIN_EMAIL) {
    return (
        <main className="p-6">
            <h1 className="text-xl font-bold mb-6">アクセス拒否</h1>
            <p className="text-2xl text-(--error)">
            このページは管理者専用ページです
            </p>
        </main>
    );
}

    // 3.Supabase から subscribers を取得
    const { data, error } = await supabaseAdmin
    .from("subscribers")
    .select("id,email,created_at")
    // 最新順。最初に入れたデータが一番上にくる。 false = 降格
    .order("created_at", { ascending: false });

    if (error) {
    return <main className="p-8 text-(--error)">エラー: {error.message}</main>;
}
    // 4. 表示は Client Component に丸投げ 
    return (
        <div className="
        max-w-150 w-full 
        border-3 border-global-line 
        rounded-3xl 
        shadow-[8px_8px_0px_var(--card)] sm:shadow-[10px_10px_0px_var(--card)]
        "
        >
            <PageTitle title="Subscribers" subtitle="登録者一覧">
                <PageTitleActions />
            </PageTitle>

            <SubscribersClient subscribers={data ?? []} />
        </div>
    );
}

