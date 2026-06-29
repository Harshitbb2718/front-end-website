import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, phone, whatsapp } = body;

    await resend.emails.send({
      from: "onboarding@resend.dev",

      to: "maddipatibharath907@gmail.com",

      subject: "New Lead Received",

      html: `
  <div
    style="
      font-family: Arial, sans-serif;
      background: #f5f5f5;
      padding: 40px;
    "
  >

    <div
      style="
        max-width: 600px;
        margin: auto;
        background: white;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      "
    >

      <!-- HEADER -->
      <div
        style="
          background: linear-gradient(
            90deg,
            #ff61f6,
            #b517ff
          );
          padding: 30px;
          text-align: center;
          color: white;
        "
      >

        <h1
          style="
            margin: 0;
            font-size: 32px;
          "
        >
          New Lead Received 🚀
        </h1>

        <p
          style="
            margin-top: 10px;
            opacity: 0.9;
          "
        >
          Design Nova Landing Page
        </p>

      </div>

      <!-- BODY -->
      <div style="padding: 35px;">

        <div
          style="
            margin-bottom: 20px;
            padding: 18px;
            background: #faf5ff;
            border-radius: 16px;
          "
        >

          <p style="margin:0;color:#888;">
            Full Name
          </p>

          <h2 style="margin:8px 0 0 0;">
            ${name}
          </h2>

        </div>

        <div
          style="
            margin-bottom: 20px;
            padding: 18px;
            background: #faf5ff;
            border-radius: 16px;
          "
        >

          <p style="margin:0;color:#888;">
            Email Address
          </p>

          <h2 style="margin:8px 0 0 0;">
            ${email}
          </h2>

        </div>

        <div
          style="
            margin-bottom: 20px;
            padding: 18px;
            background: #faf5ff;
            border-radius: 16px;
          "
        >

          <p style="margin:0;color:#888;">
            Phone Number
          </p>

          <h2 style="margin:8px 0 0 0;">
            ${phone}
          </h2>

        </div>

        <div
          style="
            margin-bottom: 20px;
            padding: 18px;
            background: #faf5ff;
            border-radius: 16px;
          "
        >

          <p style="margin:0;color:#888;">
            WhatsApp Number
          </p>

          <h2 style="margin:8px 0 0 0;">
            ${whatsapp}
          </h2>

        </div>

      </div>

      <!-- FOOTER -->
      <div
        style="
          padding: 25px;
          text-align: center;
          background: #fafafa;
          color: #777;
          font-size: 14px;
        "
      >
        © 2026 Design Nova • Lead Notification System
      </div>

    </div>

  </div>
`,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      },
    );
  }
}
