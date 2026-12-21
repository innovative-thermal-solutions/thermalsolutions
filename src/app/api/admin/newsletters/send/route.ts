import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { subject, content, recipients } = body;

    if (!subject || !content || !Array.isArray(recipients) || recipients.length === 0) {
      return NextResponse.json(
        { error: "Subject, content, and at least one recipient are required." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromAddress =
      process.env.NEWSLETTER_FROM_EMAIL || "Innovative Thermal Solutions <noreply@itscooling.com>";

    if (!resendKey) {
      return NextResponse.json({
        success: true,
        simulated: true,
        message: `Draft prepared for ${recipients.length} subscriber(s). Set RESEND_API_KEY in Vercel Environment Variables to dispatch live emails.`,
      });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: recipients,
        subject,
        text: `${content}\n\n---\nInnovative Thermal Solutions Inc. · 290 Southgate Drive, Unit #2, Guelph, ON N1G 4P5, Canada\nReply with "UNSUBSCRIBE" to opt out at any time.`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: `Email provider error: ${errText}` }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json({
      success: true,
      simulated: false,
      id: data.id,
      message: `Newsletter sent to ${recipients.length} subscriber(s).`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to send newsletter." }, { status: 500 });
  }
}
