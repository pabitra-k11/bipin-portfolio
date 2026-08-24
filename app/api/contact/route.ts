import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/siteConfig";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, projectType, budget, details } = body;

    // Server-side input validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Name is required." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { success: false, error: "Email is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!details || typeof details !== "string" || !details.trim()) {
      return NextResponse.json(
        { success: false, error: "Project details are required." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || siteConfig.email;

    const emailSubject = `New Portfolio Inquiry — ${projectType || "General"} — ${name.trim()}`;
    const emailText = `
New Project Inquiry

Name: ${name.trim()}
Email: ${email.trim()}
Phone: ${phone ? phone.trim() : "Not provided"}
Project Type: ${projectType || "General"}
Budget: ${budget || "Not specified"}

Project Details:
--------------------
${details.trim()}
--------------------

Submitted from:
Portfolio Website
`;

    // If Resend API Key is set and not placeholder, send email via Resend API
    if (resendApiKey && !resendApiKey.includes("placeholder")) {
      const resend = new Resend(resendApiKey);

      const data = await resend.emails.send({
        from: "Portfolio Contact Form <onboarding@resend.dev>",
        to: [recipientEmail],
        replyTo: email.trim(),
        subject: emailSubject,
        text: emailText
      });

      if (data.error) {
        console.error("Resend API error:", data.error);
        return NextResponse.json(
          { success: false, error: "Failed to deliver email inquiry. Please try direct email." },
          { status: 500 }
        );
      }
    } else {
      // In development or when API key is unconfigured, log details for testing
      console.log("=== Form Inquiry Received (Dev Mode) ===");
      console.log(`Subject: ${emailSubject}`);
      console.log(emailText);
      console.log("=======================================");
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully."
    });
  } catch (error) {
    console.error("Error processing contact submission:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
