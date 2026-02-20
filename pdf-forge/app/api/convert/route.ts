import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const targetFormat = formData.get('targetFormat') as string;

  if (targetFormat === 'pdf') {
    return NextResponse.json(
      { error: 'DOCX to PDF conversion requires server setup with LibreOffice' },
      { status: 501 }
    );
  }

  if (targetFormat === 'docx') {
    return NextResponse.json(
      { error: 'PDF to DOCX conversion requires server setup' },
      { status: 501 }
    );
  }

  return NextResponse.json({ error: 'Unsupported conversion' }, { status: 400 });
}
