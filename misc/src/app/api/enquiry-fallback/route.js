import { NextResponse } from 'next/server';

const FALLBACK_SCRIPT_URL =
  process.env.ENQUIRY_FALLBACK_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbxLw60yrM_9HtfrIsIJLyKTBD5FGKZ9UWUrPDe_FIquLZ3f8_hoQA_qm2RJnIRs2kub/exec';

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim().slice(0, 120);
    const email = String(body?.email || '').trim().slice(0, 160);
    const phone = String(body?.phone || '').trim().slice(0, 40);
    const service = String(body?.service || body?.subject || '').trim().slice(0, 180);
    const subject = String(body?.subject || '').trim().slice(0, 180);
    const message = String(body?.message || '').trim().slice(0, 2000);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, message: 'Valid email is required.' }, { status: 400 });
    }

    const params = new URLSearchParams();
    if (name) params.append('name', name);
    params.append('email', email);
    if (phone) params.append('phone', phone);
    if (service) params.append('service', service);
    if (subject) params.append('subject', subject);
    if (message) params.append('message', message);

    const res = await fetch(FALLBACK_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });

    if (!res.ok) {
      return NextResponse.json({ success: false, message: 'Fallback relay failed.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid enquiry request.' }, { status: 400 });
  }
}
