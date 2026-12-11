import { NextResponse } from 'next/server';
import { contactEnquirySchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body.website && String(body.website).length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const parsed = contactEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please check the form fields and try again.',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // In production, forward parsed.data to an email/CRM provider (e.g. Resend) via env var
    return NextResponse.json(
      {
        ok: true,
        message: 'Thank you for reaching out. Your enquiry has been received.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
