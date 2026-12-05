import crypto from 'node:crypto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!EMAIL_PATTERN.test(email)) {
      return Response.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const subscriberId = `sub_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 12)}`;

    return Response.json(
      {
        ok: true,
        subscriberId,
        edition: 'Edition IV',
        message: 'Welcome to the AUREVA private dispatch. Edition IV awaits.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter dispatch error:', error);
    return Response.json(
      { ok: false, error: 'Unable to register monograph subscription.' },
      { status: 500 }
    );
  }
}
