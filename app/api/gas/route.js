import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function getGasUrl() {
  return (process.env.GAS_API_URL || 'https://script.google.com/macros/s/AKfycbxhtfbx074loGtj3eKE2jS8t8bMuIi-PtNRf6kx2lQnnGk6btgcmOauU0LkgHJHb5myNQ/exec').trim();
}

async function safeParseJson(response) {
  const text = await response.text();
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch (err) {
    return {
      ok: false,
      error: 'Respons dari Google Apps Script bukan JSON valid. Pastikan Deployment Web App menggunakan akses "Siapa saja" (Anyone) dan versi terbaru.',
      snippet: text.slice(0, 240),
    };
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const testMode = searchParams.get('test');
  const gasUrl = getGasUrl();

  if (!gasUrl) {
    return NextResponse.json(
      {
        status: 'demo',
        configured: false,
        message: 'GAS_API_URL belum diatur di Environment Variables. Aplikasi berjalan dalam Mode Demo Lokal.',
      },
      { status: 200 }
    );
  }

  try {
    const targetUrl = new URL(gasUrl);
    searchParams.forEach((value, key) => {
      targetUrl.searchParams.set(key, value);
    });
    if (!targetUrl.searchParams.has('action')) {
      targetUrl.searchParams.set('action', testMode === '1' ? 'ping' : 'bootstrap');
    }

    const res = await fetch(targetUrl.toString(), {
      method: 'GET',
      redirect: 'follow',
      cache: 'no-store',
    });

    const parsed = await safeParseJson(res);
    if (!parsed.ok) {
      return NextResponse.json(
        { status: 'error', configured: true, message: parsed.error, snippet: parsed.snippet },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ...parsed.data, configured: true },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        configured: true,
        message: 'Gagal menghubungi Google Apps Script: ' + (error?.message || String(error)),
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const gasUrl = getGasUrl();

  if (!gasUrl) {
    return NextResponse.json(
      {
        status: 'demo',
        configured: false,
        message: 'GAS_API_URL belum diatur. Perubahan hanya disimpan di browser (Mode Demo Lokal).',
      },
      { status: 200 }
    );
  }

  try {
    const body = await request.json();
    const res = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(body),
      redirect: 'follow',
      cache: 'no-store',
    });

    const parsed = await safeParseJson(res);
    if (!parsed.ok) {
      return NextResponse.json(
        { status: 'error', configured: true, message: parsed.error, snippet: parsed.snippet },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ...parsed.data, configured: true },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        configured: true,
        message: 'Gagal mengirim data ke Google Apps Script: ' + (error?.message || String(error)),
      },
      { status: 500 }
    );
  }
}
