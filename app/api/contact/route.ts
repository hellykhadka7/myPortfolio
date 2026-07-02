import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const subject = `New portfolio message from ${name}`;
    const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["hellykhadka@gmail.com"],
      replyTo: email,
      subject,
      text,
    });

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { error: "Unable to send message. Try again later." },
      { status: 500 }
    );
  }
}
