import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { SITE_IMAGES } from '../config/images';
import { CONSTRUCTION_TIMELINE } from '../data/content';
import { SafeImage } from './SafeImage';

export function ConstructionTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentStage = CONSTRUCTION_TIMELINE[selectedIndex];
  const stageImage = SITE_IMAGES[currentStage.imageKey];

  const progressPercent = ((selectedIndex + 1) / CONSTRUCTION_TIMELINE.length) * 100;

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D4A437] uppercase">
            Educational Illustration
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101D2C] tracking-tight">
            Typical Building Construction Stages in Ghana
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
            Select any stage below to see how a residential or commercial build typically progresses
            from initial ground preparation to final handover.
          </p>
        </div>

        <div className="inline-flex items-start gap-2.5 text-xs text-[#64748B] bg-white border border-slate-200 px-3.5 py-2.5 max-w-sm">
          <Info className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
          <span>
            Educational visual guide illustrating standard Ghanaian building stages, not a live site
            report.
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="w-full h-1 bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#D4A437] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div
          role="tablist"
          aria-label="Construction stages timeline"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
        >
          {CONSTRUCTION_TIMELINE.map((stage, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedIndex(index)}
                className={`text-left px-3.5 py-3 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#101D2C] text-white border-[#101D2C]'
                    : 'bg-white text-[#101D2C] border-slate-200 hover:border-[#D4A437]'
                }`}
              >
                <span
                  className={`block text-xs font-semibold tabular-nums ${
                    isActive ? 'text-[#D4A437]' : 'text-[#64748B]'
                  }`}
                >
                  Stage {stage.step}
                </span>
                <span className="block text-sm font-semibold mt-0.5 truncate">{stage.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-[#101D2C]">
          <SafeImage
            src={stageImage.src}
            alt={stageImage.alt}
            fallbackTitle={currentStage.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-[#101D2C]/85 px-4 py-2 text-xs text-slate-200">
            Educational Illustration · Stage {currentStage.step}: {currentStage.title}
          </div>
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] tabular-nums">
              <span>Stage {currentStage.step} of 07</span>
              <span aria-hidden="true">·</span>
              <span>Educational Guide</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#101D2C]">
              {currentStage.title}
            </h3>

            <p className="text-base text-[#64748B] leading-relaxed">{currentStage.summary}</p>

            <ul className="space-y-3 pt-2 border-t border-slate-100">
              {currentStage.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm text-[#101D2C]">
                  <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={selectedIndex === 0}
              onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 text-sm font-medium border border-slate-300 text-[#101D2C] disabled:opacity-40 hover:bg-[#F8F7F3] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Previous Stage
            </button>
            <button
              type="button"
              disabled={selectedIndex === CONSTRUCTION_TIMELINE.length - 1}
              onClick={() =>
                setSelectedIndex((i) => Math.min(CONSTRUCTION_TIMELINE.length - 1, i + 1))
              }
              className="px-4 py-2 text-sm font-semibold bg-[#101D2C] text-white disabled:opacity-40 hover:bg-[#192B40] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Next Stage
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
