import crypto from 'node:crypto';
import { AI_TRANSFORMATIONS } from '../../src/data/transformations.js';

const PALETTE_NAMES = {
  deccan: 'Deccan Warm Minimalism',
  kyoto: 'Kyoto-Nordic Travertine',
  olive: 'Olive & Stone Atelier',
};

const DENSITY_NOTES = {
  Monastic: 'Minimal millwork footprint with expanded negative limestone planes',
  Balanced: 'Calibrated architectural restraint balancing warm timber and mineral plaster',
  'Tactile Rich': 'Layered acoustic walnut slats, woven dhurries, and brushed unlacquered brass',
};

export async function POST(request) {
  try {
    const body = await request.json();
    const presetIndex = Number.isInteger(body?.presetIndex) ? body.presetIndex : 0;
    const paletteId = typeof body?.paletteId === 'string' ? body.paletteId : 'deccan';
    const daylightWarmth = Math.max(25, Math.min(100, Number(body?.daylightWarmth) || 72));
    const materialDensity = DENSITY_NOTES[body?.materialDensity]
      ? body.materialDensity
      : 'Balanced';
    const promptBrief = typeof body?.promptBrief === 'string' ? body.promptBrief.trim() : '';
    const customFileName =
      typeof body?.customFileName === 'string' ? body.customFileName.trim() : '';

    const preset = AI_TRANSFORMATIONS[presetIndex] || AI_TRANSFORMATIONS[0];
    const paletteName = PALETTE_NAMES[paletteId] || preset.styleName;

    // Map warmth slider (25..100) into architectural color temperature (3200K cool -> 2400K warm)
    const kelvin = Math.round(3200 - ((daylightWarmth - 25) / 75) * 800);
    const lightingProfile = `${
      daylightWarmth >= 70
        ? 'Golden Afternoon Grazing Bounce'
        : daylightWarmth >= 45
          ? 'Balanced Diffused Courtyard Daylight'
          : 'Crisp Morning Mist Aperture'
    } (${kelvin}K)`;

    const synthesisId = `syn_${crypto.randomUUID().slice(0, 8)}`;

    const architecturalSummary = promptBrief
      ? `${preset.architecturalNotes} Client directive prioritized: "${promptBrief}" (${DENSITY_NOTES[materialDensity].toLowerCase()}).`
      : `${preset.architecturalNotes} Configured for ${DENSITY_NOTES[materialDensity].toLowerCase()}.`;

    return Response.json({
      ok: true,
      synthesisId,
      styleName: paletteName,
      kelvin,
      lightingProfile,
      materialDensity,
      customFileName: customFileName || null,
      architecturalSummary,
      materialSpecs: preset.materialSpecs,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Spatial synthesis error:', error);
    return Response.json(
      { ok: false, error: 'Failed to synthesize spatial concept.' },
      { status: 500 }
    );
  }
}
