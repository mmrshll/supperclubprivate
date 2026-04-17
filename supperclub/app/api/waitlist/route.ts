import { NextRequest, NextResponse } from "next/server";

/**
 * Waitlist endpoint. Currently a no-op stub — swap the TODO section for your
 * real integration (Resend, ConvertKit, Airtable, Vercel KV, Supabase, etc.).
 *
 * The client (components/Waitlist.tsx) already posts to this shape:
 *   POST /api/waitlist  { email: string }
 * Uncomment the fetch call in Waitlist.tsx once this endpoint is live.
 */
export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Invalid email" },
        { status: 400 }
      );
    }

    // TODO: persist the email. Examples:
    //
    // Resend audience:
    //   await resend.contacts.create({ email, audienceId: "..." });
    //
    // Vercel KV:
    //   import { kv } from "@vercel/kv";
    //   await kv.sadd("waitlist", email);
    //
    // Airtable:
    //   await fetch(airtableUrl, { method: "POST", headers, body: ... });

    console.log("Waitlist signup:", email);

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}
