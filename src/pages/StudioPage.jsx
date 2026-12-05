import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles, Sun, Upload, Layers } from 'lucide-react';
import { AI_TRANSFORMATIONS } from '../data/transformations.js';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider.jsx';
import { MaskText } from '../components/MaskText.jsx';

const PROCESSING_STEPS = [
  'Mapping spatial geometry & glazing mullions...',
  'Calibrating regional solar azimuth & shadows...',
  'Composing limewash, quarry stone & Burma teak...',
  'Synthesizing architectural light render...',
];

const AESTHETIC_PALETTES = [
  { id: 'deccan', label: 'Deccan Warm Minimalism', accent: '#B49A70' },
  { id: 'kyoto', label: 'Kyoto-Nordic Travertine', accent: '#8A8377' },
  { id: 'olive', label: 'Olive & Stone Atelier', accent: '#515B45' },
];

export function StudioPage({ onSaveConcept, onOpenInquiry }) {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [selectedPaletteId, setSelectedPaletteId] = useState('deccan');
  const [daylightWarmth, setDaylightWarmth] = useState(72);
  const [materialDensity, setMaterialDensity] = useState('Balanced');
  const [promptBrief, setPromptBrief] = useState('');

  const [customUploadUrl, setCustomUploadUrl] = useState(null);
  const [customFileName, setCustomFileName] = useState(null);
  const fileInputRef = useRef(null);

  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [savedNotice, setSavedNotice] = useState(false);
  const [serverSynthesis, setServerSynthesis] = useState(null);

  const activePreset = AI_TRANSFORMATIONS[selectedPresetIdx] ?? AI_TRANSFORMATIONS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomUploadUrl(objectUrl);
    setCustomFileName(file.name);
    setSavedNotice(false);
  };

  const handleSynthesize = async () => {
    setIsSynthesizing(true);
    setStepIdx(0);
    setSavedNotice(false);

    const apiCall = fetch('/api/studio/synthesize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        presetIndex: selectedPresetIdx,
        paletteId: selectedPaletteId,
        daylightWarmth,
        materialDensity,
        promptBrief,
        customFileName,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);

    const interval = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= PROCESSING_STEPS.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 450);

    const [apiResult] = await Promise.all([
      apiCall,
      new Promise((resolve) => setTimeout(resolve, 1850)),
    ]);

    clearInterval(interval);
    if (apiResult?.ok) {
      setServerSynthesis(apiResult);
    }
    setIsSynthesizing(false);
  };

  const handleSaveToAtelier = () => {
    const paletteObj = AESTHETIC_PALETTES.find((p) => p.id === selectedPaletteId);
    const concept = {
      id: serverSynthesis?.synthesisId || `concept-${Date.now()}`,
      title: customFileName
        ? `Custom Room · ${paletteObj?.label ?? activePreset.styleName}`
        : activePreset.title,
      styleName: serverSynthesis?.styleName ?? paletteObj?.label ?? activePreset.styleName,
      beforeImage: customUploadUrl ?? activePreset.beforeImage,
      afterImage: activePreset.afterImage,
      daylightWarmth,
      materialDensity,
      notes:
        serverSynthesis?.architecturalSummary ||
        promptBrief.trim() ||
        `${activePreset.roomType} calibrated at ${daylightWarmth}% warm natural luminance.`,
      createdAt: 'Just now',
    };
    onSaveConcept(concept);
    setSavedNotice(true);
  };

  const beforeImgToUse = customUploadUrl ?? activePreset.beforeImage;
  const afterImgToUse = activePreset.afterImage;

  const displayedLighting =
    serverSynthesis?.lightingProfile ?? activePreset.lightingCalibration;
  const displayedNotes =
    serverSynthesis?.architecturalSummary ?? activePreset.architecturalNotes;
  const displayedSpecs =
    serverSynthesis?.materialSpecs ?? activePreset.materialSpecs;

  return (
    <div className="bg-[#F7F5F0] text-[#242421] pt-32 sm:pt-36 pb-28 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px] space-y-14">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#242421]/14 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#515B45]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>02 · AUREVA Spatial Intelligence Engine</span>
            </span>
            <MaskText
              as="h1"
              className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.015em]"
            >
              Intelligent <em className="italic">Room Transformation</em>
            </MaskText>
          </div>
          <div className="lg:col-span-4 space-y-2">
            <p className="text-sm text-[#242421]/78 leading-relaxed">
              Test noble materials, natural daylight temperatures, and contemporary Indian or
              minimalist proportions directly onto raw architectural shells.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <aside className="lg:col-span-4 space-y-8 bg-[#E9E2D6]/55 p-6 sm:p-8 border border-[#242421]/10">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A8377]">
                  01 · Spatial Shell Source
                </span>
                {customUploadUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomUploadUrl(null);
                      setCustomFileName(null);
                    }}
                    className="text-[10px] uppercase tracking-[0.18em] text-[#515B45] underline cursor-pointer"
                  >
                    Use Curated Shell
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {AI_TRANSFORMATIONS.map((preset, idx) => {
                  const selected = !customUploadUrl && selectedPresetIdx === idx;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setCustomUploadUrl(null);
                        setCustomFileName(null);
                        setSelectedPresetIdx(idx);
                        setSelectedPaletteId(
                          idx === 0 ? 'deccan' : idx === 1 ? 'kyoto' : 'olive'
                        );
                        setServerSynthesis(null);
                        setSavedNotice(false);
                      }}
                      className={`group relative overflow-hidden aspect-[4/3] border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#242421] ring-1 ring-[#242421]'
                          : 'border-[#242421]/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={preset.beforeImage}
                        alt={preset.roomType}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-[#242421]/80 px-1.5 py-0.5 font-coord text-[9px] text-[#F7F5F0]">
                        {preset.indexNumber}
                      </span>
                    </button>
                  );
                })}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 border border-dashed border-[#242421]/30 py-3 text-[10px] uppercase tracking-[0.2em] text-[#242421]/80 hover:border-[#515B45] hover:bg-[#F7F5F0]/60 transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{customFileName ? `Uploaded: ${customFileName}` : 'Upload Your Own Room'}</span>
              </button>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#242421]/12">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A8377] block">
                02 · Aesthetic Direction
              </span>
              <div className="space-y-2">
                {AESTHETIC_PALETTES.map((pal, idx) => {
                  const active = selectedPaletteId === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => {
                        setSelectedPaletteId(pal.id);
                        if (!customUploadUrl) setSelectedPresetIdx(idx);
                        setServerSynthesis(null);
                        setSavedNotice(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#242421] bg-[#242421] text-[#F7F5F0]'
                          : 'border-[#242421]/15 bg-[#F7F5F0]/55 text-[#242421] hover:border-[#242421]/45'
                      }`}
                    >
                      <span>{pal.label}</span>
                      <span
                        className="h-3 w-3 border border-white/25"
                        style={{ backgroundColor: pal.accent }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#242421]/12">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#8A8377]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-[#B49A70]" />
                    Solar Warmth
                  </span>
                  <span className="font-coord text-[#242421]">{daylightWarmth}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={100}
                  value={daylightWarmth}
                  onChange={(e) => setDaylightWarmth(Number(e.target.value))}
                  aria-label="Solar daylight warmth"
                  className="w-full accent-[#515B45] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8A8377]">
                  <Layers className="h-3.5 w-3.5 text-[#515B45]" />
                  Material Density
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Monastic', 'Balanced', 'Tactile Rich'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setMaterialDensity(mode)}
                      className={`py-2 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                        materialDensity === mode
                          ? 'border-[#515B45] bg-[#515B45] text-[#F7F5F0]'
                          : 'border-[#242421]/15 text-[#242421]/75 hover:border-[#242421]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#242421]/12">
              <label className="block text-[10px] uppercase tracking-[0.24em] text-[#8A8377]">
                03 · Spatial Intent Notes
              </label>
              <textarea
                rows={2}
                value={promptBrief}
                onChange={(e) => setPromptBrief(e.target.value)}
                placeholder="Preserve corner window sightlines, add hand-troweled limewash and travertine monolith..."
                className="w-full bg-transparent border-b border-[#242421]/25 focus:border-[#515B45] py-2 text-xs focus:outline-none resize-none"
              />
            </div>

            <button
              type="button"
              disabled={isSynthesizing}
              onClick={handleSynthesize}
              className="w-full flex items-center justify-center gap-2.5 bg-[#242421] text-[#F7F5F0] py-4 text-[10px] uppercase tracking-[0.25em] font-medium hover:bg-[#515B45] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B49A70]" />
              <span>{isSynthesizing ? 'Synthesizing...' : 'Synthesize Spatial Concept'}</span>
            </button>
          </aside>

          <div className="lg:col-span-8 space-y-8">
            <div className="relative">
              <BeforeAfterSlider
                beforeImage={beforeImgToUse}
                afterImage={afterImgToUse}
                beforeLabel={
                  customUploadUrl ? `Uploaded · ${customFileName}` : activePreset.beforeCaption
                }
                afterLabel={activePreset.afterCaption}
                aspectClass="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]"
              />

              <AnimatePresence>
                {isSynthesizing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-[#242421]/82 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center text-[#F7F5F0]"
                  >
                    <div className="max-w-md w-full space-y-6">
                      <span className="font-coord text-[10px] uppercase tracking-[0.3em] text-[#B49A70] block">
                        AUREVA SPATIAL ENGINE · PASS {stepIdx + 1} / {PROCESSING_STEPS.length}
                      </span>
                      <p className="font-editorial text-2xl sm:text-3xl font-light">
                        {PROCESSING_STEPS[stepIdx]}
                      </p>
                      <div className="h-[1px] w-full bg-[#F7F5F0]/20 overflow-hidden">
                        <motion.div
                          initial={{ width: '10%' }}
                          animate={{
                            width: `${((stepIdx + 1) / PROCESSING_STEPS.length) * 100}%`,
                          }}
                          transition={{ duration: 0.45 }}
                          className="h-full bg-[#B49A70]"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-[#242421]/14">
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#8A8377]">
                  <span className="text-[#515B45] font-medium">
                    {serverSynthesis?.styleName ?? activePreset.styleName}
                  </span>
                  <span>·</span>
                  <span className="font-coord">{displayedLighting}</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-light">
                  {activePreset.title}
                </h2>
                <p className="text-sm text-[#242421]/78 leading-relaxed">{displayedNotes}</p>
              </div>

              <div className="md:col-span-5 space-y-4">
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#8A8377]">
                  Specified Architectural Bill of Finishes
                </span>
                <div className="space-y-2.5 border-y border-[#242421]/12 py-4">
                  {displayedSpecs.map((spec) => (
                    <div key={spec.element} className="flex justify-between gap-4 text-xs">
                      <span className="text-[#8A8377] shrink-0">{spec.element}</span>
                      <span className="text-right font-medium text-[#242421]">
                        {spec.specification}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveToAtelier}
                    className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 text-[10px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                      savedNotice
                        ? 'bg-[#515B45] text-[#F7F5F0]'
                        : 'border border-[#242421] text-[#242421] hover:bg-[#E9E2D6]'
                    }`}
                  >
                    {savedNotice ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Saved to Atelier</span>
                      </>
                    ) : (
                      <span>Save Concept to Atelier</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`AI Concept: ${activePreset.styleName}`)}
                    className="flex items-center justify-center gap-2 bg-[#242421] text-[#F7F5F0] px-5 py-3.5 text-[10px] uppercase tracking-[0.22em] hover:bg-[#515B45] transition-colors cursor-pointer"
                  >
                    <span>Execute With Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
