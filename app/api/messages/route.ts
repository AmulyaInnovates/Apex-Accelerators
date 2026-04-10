import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { Resend } from "resend";

const resend = new Resend("re_WtowVxwi_9fu5JkzbBXYPtpDC8RR7w55b");
const DATA_FILE = path.join(process.cwd(), "data", "messages.json");
const ADMIN_PASSWORD = "needforspeedF1@Racing";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
};

function readMessages(): Message[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeMessages(messages: Message[]): void {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2), "utf-8");
}

// POST — save a new message
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const newMessage: Message = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: String(name).slice(0, 200),
      email: String(email).slice(0, 200),
      message: String(message).slice(0, 5000),
      timestamp: new Date().toISOString(),
    };

    const messages = readMessages();
    messages.push(newMessage);
    writeMessages(messages);

    // Send email via Resend
    try {
      await resend.emails.send({
        from: "onboarding@resend.dev",
        to: "apex.accelerator7@gmail.com",
        subject: `New Message from ${name} (Apex Accelerator)`,
        replyTo: email,
        html: `
          <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <hr />
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Failed to send email via Resend:", emailError);
      // We log the error but still return success so the user sees a valid submission
    }

    return NextResponse.json({ success: true, id: newMessage.id });
  } catch {
    return NextResponse.json(
      { error: "Failed to save message." },
      { status: 500 }
    );
  }
}

// GET — admin access to view all messages
export async function GET(req: NextRequest) {
  const password = req.nextUrl.searchParams.get("password");

  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 401 }
    );
  }

  const messages = readMessages();
  return NextResponse.json({ messages });
}
