import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { error: 'Online admissions are disabled. Please use the course inquiry form.' },
    { status: 410 }
  );
}

export async function GET() {
  return NextResponse.json(
    { status: 'disabled', message: 'Online admissions are not enabled.' },
    { status: 410 }
  );
}
