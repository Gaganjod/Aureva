import crypto from 'node:crypto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const city = typeof body?.city === 'string' ? body.city.trim() : '';
    const scope = typeof body?.scope === 'string' ? body.scope.trim() : 'Residential Advisory';
    const tier = typeof body?.tier === 'string' ? body.tier.trim() : 'Bespoke';
    const notes = typeof body?.notes === 'string' ? body.notes.trim() : '';
    const contextLabel = typeof body?.contextLabel === 'string' ? body.contextLabel.trim() : '';

    if (!name || !EMAIL_PATTERN.test(email) || !city) {
      return Response.json(
        {
          ok: false,
          error: 'Please provide your name, a valid email address, and residence city.',
        },
        { status: 400 }
      );
    }

    const token = crypto.randomInt(1000, 9999);
    const referenceCode = `AUR-${token}`;

    return Response.json(
      {
        ok: true,
        referenceCode,
        receivedAt: new Date().toISOString(),
        advisorCity: city,
        dossier: {
          name,
          email,
          city,
          scope,
          tier,
          notes,
          contextLabel,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Inquiry submission failed:', error);
    return Response.json(
      { ok: false, error: 'Unable to log architectural inquiry at this time.' },
      { status: 500 }
    );
  }
}
