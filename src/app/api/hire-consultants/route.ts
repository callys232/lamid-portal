import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { consultantId, consultantEmail } = await request.json();

    if (!consultantId || !consultantEmail) {
      return NextResponse.json(
        { error: "Missing consultantId or consultantEmail" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail", // or your SMTP provider
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email consultant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: consultantEmail,
      subject: "New Hire Request",
      text: `You have been hired! Consultant ID: ${consultantId}`,
    });

    // Notify admins
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "Consultant Hire Notification",
      text: `Consultant ${consultantId} has been hired.`,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Hire consultant error:", error);

    return NextResponse.json(
      { error: "Failed to process hire request" },
      { status: 500 }
    );
  }
}
