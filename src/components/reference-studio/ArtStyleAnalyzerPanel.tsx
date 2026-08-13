import React from 'react';
import { 
  Sparkles, 
  Lock, 
  Unlock, 
  Palette, 
  Layers, 
  Sliders, 
  Check, 
  Brush, 
  Compass, 
  Sun, 
  Eye,
  FileText,
  RefreshCw
} from 'lucide-react';
import { useStory } from '../../context/StoryContext';
import { MasterArtBible } from '../../types';

export const ArtStyleAnalyzerPanel: React.FC = () => {
  const { 
    referenceStudio, 
    updateMasterArtBible, 
    analyzeArtStyleGuideAi,
    updateReferenceStudio,
    isAiGenerating 
  } = useStory();

  const bible = referenceStudio.masterArtBible;
  const isLocked = bible.isLocked;

  const handleBibleField = (field: keyof MasterArtBible, val: any) => {
    updateMasterArtBible({ [field]: val });
  };

  const handleColorChange = (index: number, newColor: string) => {
    const updated = [...referenceStudio.extractedPalette];
    updated[index] = newColor;
    updateReferenceStudio(prev => ({
      ...prev,
      extractedPalette: updated,
    }));
  };

  const handleAddPaletteColor = () => {
    updateReferenceStudio(prev => ({
      ...prev,
      extractedPalette: [...prev.extractedPalette, '#d97706'],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Overview & Master Prompt Banner */}
      <div className="p-5 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-900 rounded-2xl border border-amber-500/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Brush className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-zinc-100">Master Art Direction Profile</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  isLocked ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {isLocked ? 'Locked System' : 'Draft / Unlocked'}
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                16-point artistic DNA extracted from uploaded style guides, enforcing unified rendering, line weight, and color across the book.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateMasterArtBible({ isLocked: !isLocked })}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                isLocked
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                  : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:border-zinc-600'
              }`}
            >
              {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              <span>{isLocked ? 'Art Style Locked' : 'Lock Art Style'}</span>
            </button>

            <button
              onClick={() => analyzeArtStyleGuideAi()}
              disabled={isAiGenerating}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl text-xs transition-colors shadow-sm disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAiGenerating ? 'Analyzing...' : 'Re-Analyze Uploaded Guides'}</span>
            </button>
          </div>
        </div>

        {/* Master Prompt Summary Box */}
        <div className="p-3.5 bg-zinc-950/80 rounded-xl border border-zinc-800/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              Master Prompt Profile (Injected into every generation)
            </span>
            <span className="text-[10px] text-zinc-500 font-mono">Priority 2 Art Direction Anchor</span>
          </div>
          <textarea
            value={bible.summaryPromptProfile}
            onChange={(e) => handleBibleField('summaryPromptProfile', e.target.value)}
            rows={2}
            className="w-full bg-zinc-900 text-xs text-zinc-200 rounded-lg p-2.5 border border-zinc-800 focus:border-amber-500 focus:outline-none resize-none font-serif leading-relaxed"
          />
        </div>
      </div>

      {/* Dual Slider: Realism vs Stylization */}
      <div className="p-4 bg-zinc-900/80 rounded-xl border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
              Realism vs. Stylization Calibration
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-zinc-300">Realism: <strong className="text-amber-400">{bible.realismPercent}%</strong></span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-300">Stylization: <strong className="text-indigo-400">{bible.stylizationPercent}%</strong></span>
          </div>
        </div>

        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={100}
            value={bible.realismPercent}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              updateMasterArtBible({
                realismPercent: val,
                stylizationPercent: 100 - val,
              });
            }}
            className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-zinc-500 font-medium">
            <span>0% (Hyper-Stylized / Graphic Comic)</span>
            <span>50% (Balanced Editorial / Concept Art)</span>
            <span>100% (High-Fidelity Painterly Realism)</span>
          </div>
        </div>
      </div>

      {/* Extracted Color Palette */}
      <div className="p-4 bg-zinc-900/80 rounded-xl border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
              Harmonized Palette (Extracted from Style References)
            </span>
          </div>
          <button
            onClick={handleAddPaletteColor}
            className="text-[11px] text-amber-400 hover:text-amber-300 font-medium"
          >
            + Add Swatch
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {referenceStudio.extractedPalette.map((color, idx) => (
            <div key={idx} className="flex items-center gap-2 p-1.5 bg-zinc-950 rounded-lg border border-zinc-800">
              <input
                type="color"
                value={color}
                onChange={(e) => handleColorChange(idx, e.target.value)}
                className="w-7 h-7 rounded border-0 cursor-pointer bg-transparent"
              />
              <input
                type="text"
                value={color}
                onChange={(e) => handleColorChange(idx, e.target.value)}
                className="w-16 bg-transparent text-xs font-mono text-zinc-300 focus:outline-none uppercase"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 16 Art Direction Dimensions Grid */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>Core Art Direction Dimensions (16 Attributes)</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* 1. Medium */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              1. Artistic Medium
            </label>
            <input
              type="text"
              value={bible.medium}
              onChange={(e) => handleBibleField('medium', e.target.value)}
              placeholder="e.g. Oil on rough linen, watercolor gouache, India ink wash..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 2. Rendering Technique */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              2. Rendering Technique
            </label>
            <input
              type="text"
              value={bible.renderingTechnique}
              onChange={(e) => handleBibleField('renderingTechnique', e.target.value)}
              placeholder="e.g. Painterly realism, flat cell graphic, cross-hatching..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 3. Line Quality */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              3. Line Quality
            </label>
            <input
              type="text"
              value={bible.lineQuality}
              onChange={(e) => handleBibleField('lineQuality', e.target.value)}
              placeholder="e.g. Expressive dip pen, soft lineless edges, uniform vector..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 4. Brush Character */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              4. Brush Character
            </label>
            <input
              type="text"
              value={bible.brushCharacter}
              onChange={(e) => handleBibleField('brushCharacter', e.target.value)}
              placeholder="e.g. Visible bristle marks, buttery impasto, dry scumble..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 5. Texture */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              5. Canvas & Paper Texture
            </label>
            <input
              type="text"
              value={bible.texture}
              onChange={(e) => handleBibleField('texture', e.target.value)}
              placeholder="e.g. Heavy cold-press paper grain, halftone newsprint, linen tooth..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 6. Color Treatment */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              6. Color Treatment
            </label>
            <input
              type="text"
              value={bible.colorTreatment}
              onChange={(e) => handleBibleField('colorTreatment', e.target.value)}
              placeholder="e.g. Warm amber glaze, desaturated noir, luminous pastel..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 7. Contrast & Values */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              7. Value & Contrast
            </label>
            <input
              type="text"
              value={bible.contrast}
              onChange={(e) => handleBibleField('contrast', e.target.value)}
              placeholder="e.g. Deep velvety blacks with stark highlights, high-key bright..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 8. Lighting System */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              8. Lighting & Shadows
            </label>
            <input
              type="text"
              value={bible.lighting}
              onChange={(e) => handleBibleField('lighting', e.target.value)}
              placeholder="e.g. Dramatic single directional key light, soft diffused ambient..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 9. Facial Rendering */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              9. Facial Rendering & Emotion
            </label>
            <input
              type="text"
              value={bible.facialRendering}
              onChange={(e) => handleBibleField('facialRendering', e.target.value)}
              placeholder="e.g. Sculptural bone structure, expressive caricature, cinematic..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 10. Background Treatment */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              10. Background Treatment
            </label>
            <input
              type="text"
              value={bible.backgroundTreatment}
              onChange={(e) => handleBibleField('backgroundTreatment', e.target.value)}
              placeholder="e.g. Soft atmospheric suggestions, detailed architectural grids..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 11. Visual Density */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              11. Visual Density & Negative Space
            </label>
            <input
              type="text"
              value={bible.visualDensity}
              onChange={(e) => handleBibleField('visualDensity', e.target.value)}
              placeholder="e.g. Spacious with generous breathing room, kinetic action packed..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 12. Perspective & Camera */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              12. Perspective & Camera
            </label>
            <input
              type="text"
              value={bible.perspective}
              onChange={(e) => handleBibleField('perspective', e.target.value)}
              placeholder="e.g. Cinematic eye-level 50mm, dramatic low-angle worm's-eye..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 13. Mood */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              13. Mood & Atmosphere
            </label>
            <input
              type="text"
              value={bible.mood}
              onChange={(e) => handleBibleField('mood', e.target.value)}
              placeholder="e.g. Melancholic introspective, electrifying high stakes..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* 14. Composition Rules */}
          <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-1.5 md:col-span-2">
            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              14. Composition Rules & Framing
            </label>
            <input
              type="text"
              value={bible.compositionRules}
              onChange={(e) => handleBibleField('compositionRules', e.target.value)}
              placeholder="e.g. Golden spiral focal balance, rule-of-thirds, clean silhouettes against lit backdrop..."
              className="w-full bg-zinc-950 text-xs text-zinc-200 rounded p-2 border border-zinc-800 focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
