import { SPACES } from '../src/data/spaces.js';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = (searchParams.get('category') || 'All').trim();
    const materialsParam = (searchParams.get('materials') || '').trim();
    const query = (searchParams.get('q') || '').trim().toLowerCase();

    const selectedMaterials = materialsParam
      ? materialsParam.split(',').map((m) => m.trim()).filter(Boolean)
      : [];

    const filtered = SPACES.filter((space) => {
      const catMatch = category === 'All' || space.category === category;
      const matMatch =
        selectedMaterials.length === 0 ||
        selectedMaterials.every((mat) => space.materials.includes(mat));
      const queryMatch =
        !query ||
        space.title.toLowerCase().includes(query) ||
        space.location.toLowerCase().includes(query) ||
        space.architectName.toLowerCase().includes(query) ||
        space.category.toLowerCase().includes(query) ||
        space.materials.some((m) => m.toLowerCase().includes(query));

      return catMatch && matMatch && queryMatch;
    });

    return Response.json({
      ok: true,
      count: filtered.length,
      total: SPACES.length,
      spaces: filtered,
    });
  } catch (error) {
    console.error('Spaces API error:', error);
    return Response.json({ ok: false, error: 'Failed to query spatial archive' }, { status: 500 });
  }
}
