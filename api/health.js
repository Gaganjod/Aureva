export async function GET() {
  try {
    return Response.json({
      status: 'ok',
      service: 'aureva-node-api',
      runtime: 'nodejs',
      nodeVersion: process.version,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Health check failed:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
