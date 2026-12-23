import { NextResponse } from 'next/server';

const BACKEND_API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${BACKEND_API_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: body?.name,
        email: body?.email,
        phone: body?.phone,
        contact: body?.contact || body?.phone || body?.email,
        subject: body?.subject || 'General Academy Inquiry',
        interest: body?.interest || 'general',
        course: body?.course,
        shift: body?.shift,
        message: body?.message,
        source: body?.source || 'contact',
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message || 'Unable to submit inquiry to backend database.',
        },
        { status: response.status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: data?.message || 'Your inquiry has been stored successfully.',
        inquiryId: data?.data?.enquiry?._id,
        directWhatsAppUrl: data?.data?.directWhatsAppUrl,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Backend database service is currently unreachable. Please try again later.',
      },
      { status: 503 }
    );
  }
}
