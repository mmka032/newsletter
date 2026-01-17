import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { transporter } from "@/lib/mailer";
import { getEmailTemplate } from "@/lib/getTemplate";

function isValidEmail(s: string){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req: Request) {
    try{
        const { email: raw } = await req.json()
        const email = String(raw || "").trim().toLowerCase();

        if(!isValidEmail(email)){
            return NextResponse.json({message : "メールアドレスの形式が正しくありません。もう一度ご確認ください。"}, {status: 400});
        }

        // Supabaseに保存
        const {error} = await supabaseAdmin
        .from("subscribers")
        .insert([{ email }]);

        if (error){
            if (error.message.includes("duplicate key")){
                return NextResponse.json({message : "こちらのメールアドレスは、すでに登録されています。"}, {status: 409});
            }
            console.error("DB error:" , error);
            return NextResponse.json({message : "登録中にエラーが発生しました。しばらくしてからもう一度お試しください。"}, {status: 500});
        }

        // nodemailerのハンドリング
        const html = getEmailTemplate("welcome.html", { email });

        await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to: email,
            subject: "メールマガジンへようこそ",
            html,
        })
        return  NextResponse.json({message : "通信中にエラーが発生しました。時間をおいて再度お試しください。"}, {status: 200});

    } catch(error) {
        console.error("API error:", error);
        return NextResponse.json({message : "サーバーエラー"}, {status: 500});
    }
}