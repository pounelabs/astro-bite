import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getResend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { message: "Email is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Insert into Supabase
    const supabase = getSupabase();
    const { error: dbError } = await supabase
      .from("subscribers")
      .insert({ email: email.toLowerCase().trim() });

    if (dbError) {
      if (dbError.code === "23505") {
        return NextResponse.json(
          { message: "You're already on the crew! Check your inbox." },
          { status: 409 }
        );
      }
      console.error("Supabase error:", dbError);
      return NextResponse.json(
        { message: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    // Send welcome email via Resend
    const resend = getResend();
    await resend.emails.send({
      from: "Astro-Bite <onboarding@resend.dev>",
      to: email.toLowerCase().trim(),
      subject: "Welcome aboard, astronaut! 🚀",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; background: #FFC83D; padding: 32px; border: 4px solid #000;">
          <h1 style="font-size: 28px; font-weight: bold; margin-bottom: 16px; color: #000;">
            Welcome to ASTRO-BITE! 🍔
          </h1>
          <p style="font-size: 16px; line-height: 1.6; color: #000; margin-bottom: 16px;">
            You've just joined the tastiest crew in the galaxy.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #000; margin-bottom: 16px;">
            Every day, we'll beam the best food news, recipes, and discoveries straight to your inbox — all in 5 minutes or less.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #000;">
            Get ready for lift off! 🚀
          </p>
          <p style="font-size: 14px; color: rgba(0,0,0,0.5); margin-top: 24px;">
            — The Astro-Bite Crew
          </p>
        </div>
      `,
    });

    return NextResponse.json(
      { message: "Welcome aboard, astronaut! Check your inbox." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { message: "Houston, we have a problem. Try again!" },
      { status: 500 }
    );
  }
}
