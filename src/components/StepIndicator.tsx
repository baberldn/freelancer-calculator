"use client";

import { t, Lang } from "@/lib/i18n";

interface StepIndicatorProps {
  currentStep: number;
  lang: Lang;
}

export default function StepIndicator({ currentStep, lang }: StepIndicatorProps) {
  const tx = t[lang];
  const steps = [
    { id: 1, label: tx.step1 },
    { id: 2, label: tx.step2 },
    { id: 3, label: tx.step3 },
    { id: 4, label: tx.step4 },
  ];

  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              step.id < currentStep
                ? "bg-violet-500 text-white"
                : step.id === currentStep
                ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-lg shadow-violet-500/30"
                : "bg-white/10 text-white/40"
            }`}>
              {step.id < currentStep ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : step.id}
            </div>
            <span className={`mt-2 text-xs font-medium hidden sm:block transition-colors duration-300 ${
              step.id === currentStep ? "text-violet-400" : step.id < currentStep ? "text-white/60" : "text-white/30"
            }`}>
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`h-px w-12 sm:w-20 mx-1 transition-all duration-500 ${
              step.id < currentStep ? "bg-violet-500" : "bg-white/10"
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}
