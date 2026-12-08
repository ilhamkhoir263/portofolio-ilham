import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format data tidak valid." },
      { status: 400 }
    );
  }

  // Deteksi bot melalui honeypot: kembalikan sukses semu agar bot tidak mencoba ulang
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Pesan berhasil dikirim." },
      { status: 200 }
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !errors[key]) {
        errors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Validasi gagal. Mohon periksa kembali isian formulir.",
        errors,
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();

  try {
    // Opsi 1: Pengiriman email via Resend REST API
    if (resendApiKey) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        "Portfolio <onboarding@resend.dev>";
      const toEmail =
        process.env.CONTACT_TO_EMAIL?.trim() || "ilhamkhoir60@gmail.com";

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portofolio] ${subject}`,
          text: [
            "Pesan Baru dari Website Portofolio",
            `Nama: ${name}`,
            `Email: ${email}`,
            `Subjek: ${subject}`,
            "",
            message,
          ].join("\n"),
          html: `
            <div style="font-family: sans-serif; line-height: 1.6; color: #18181b;">
              <h2>Pesan Baru dari Website Portofolio</h2>
              <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subjek:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error("[Contact API - Resend Error]:", errorText);
        return NextResponse.json(
          {
            ok: false,
            message:
              "Layanan pengiriman email sedang mengalami kendala. Silakan hubungi langsung melalui email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Pesan berhasil dikirim. Terima kasih telah menghubungi, saya akan membalas secepatnya.",
        },
        { status: 200 }
      );
    }

    // Opsi 2: Pengiriman via Formspree
    if (formspreeEndpoint) {
      const formspreeResponse = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!formspreeResponse.ok) {
        console.error(
          "[Contact API - Formspree Error]:",
          formspreeResponse.status
        );
        return NextResponse.json(
          {
            ok: false,
            message:
              "Layanan pengiriman pesan sedang mengalami kendala. Silakan hubungi langsung melalui email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Pesan berhasil dikirim. Terima kasih telah menghubungi, saya akan membalas secepatnya.",
        },
        { status: 200 }
      );
    }

    // Mode pengembangan lokal (jika RESEND_API_KEY & FORMSPREE_ENDPOINT belum diisi)
    console.info("[Contact API - Local Preview Mode]", {
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Pesan tervalidasi (mode lokal). Atur RESEND_API_KEY atau FORMSPREE_ENDPOINT di .env.local untuk pengiriman email langsung.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API - Unexpected Error]:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.",
      },
      { status: 500 }
    );
  }
}