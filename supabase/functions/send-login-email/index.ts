// supabase/functions/send-login-email/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

serve(async (req) => {
  const { email } = await req.json();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Repurpose Craft <no-reply@yourdomain.com>", // ← change this
      to: [email],
      subject: "🎉 You're logged in to Repurpose Craft!",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 32px; background: #f9f6f1; border-radius: 12px;">
          <h1 style="color: #2d5a3d; font-size: 28px;">Hurray! 🎉</h1>
          <p style="color: #444; font-size: 16px;">
            You've successfully logged into <strong>Repurpose Craft</strong>!
          </p>
          <p style="color: #444; font-size: 16px;">
            Enjoy your shopping and keep crafting sustainably. 🌿
          </p>
          <a href="https://yoursite.com/shop" style="display:inline-block; margin-top: 16px; padding: 12px 24px; background: #2d5a3d; color: white; border-radius: 8px; text-decoration: none;">
            Start Shopping →
          </a>
          <p style="color: #999; font-size: 12px; margin-top: 32px;">
            If this wasn't you, please secure your account immediately.
          </p>
        </div>
      `,
    }),
  });

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
});