"use client";

import { useState } from "react";
import StepIndicator from "./StepIndicator";
import InputField from "./InputField";
import SelectField from "./SelectField";
import ResultCard from "./ResultCard";
import { CalculatorInput } from "@/types";
import { calculate, formatCurrency, EXPERIENCE_LEVEL_LABELS } from "@/lib/calculator";
import { t, Lang } from "@/lib/i18n";

const defaultInput: CalculatorInput = {
  name: "",
  email: "",
  projectName: "",
  clientName: "",
  serviceCategory: "web-development",
  projectDescription: "",
  estimatedHours: 40,
  experienceLevel: "mid",
  monthlyRent: 0,
  monthlySubscriptions: 500,
  monthlyOther: 500,
  desiredMonthlyIncome: 30000,
  workingDaysPerMonth: 22,
  workingHoursPerDay: 8,
  taxRate: 20,
  profitMargin: 20,
  revisionCount: 3,
  deliveryDays: 14,
};

interface Props { lang: Lang; }

export default function Calculator({ lang }: Props) {
  const [step, setStep] = useState(1);
  const [input, setInput] = useState<CalculatorInput>(defaultInput);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const tx = t[lang];

  const update = (field: keyof CalculatorInput) => (value: string) => {
    setInput((prev) => ({
      ...prev,
      [field]: typeof defaultInput[field] === "number" ? (parseFloat(value) || 0) : value,
    }));
  };

  const result = calculate(input);

  const handleGeneratePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      const { generateProposalPDF } = await import("@/lib/generatePDF");
      await generateProposalPDF({ input, result, generatedAt: new Date(), lang });
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const experienceLevelOptions = Object.entries(EXPERIENCE_LEVEL_LABELS).map(([value, label]) => ({ value, label }));
  const fc = (n: number) => formatCurrency(n, lang);

  const suffix = lang === "tr" ? { hours: "saat", days: "gün", piece: "adet", pct: "%", currency: "₺" }
                              : { hours: "hrs",  days: "days", piece: "pcs", pct: "%", currency: "$" };

  return (
    <div className="max-w-2xl mx-auto">
      <StepIndicator currentStep={step} lang={lang} />

      <div className="rounded-3xl border border-white/10 overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="p-6 sm:p-8">

          {/* ADIM 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-1">{tx.step1Title}</h2>
                <p className="text-sm text-white/40">{tx.step1Desc}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label={tx.fullName} value={input.name} onChange={update("name")}
                  placeholder={lang === "tr" ? "Ahmet Yılmaz" : "John Doe"} required />
                <InputField label={tx.email} value={input.email} onChange={update("email")}
                  type="email" placeholder="you@email.com" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label={tx.clientName} value={input.clientName} onChange={update("clientName")}
                  placeholder={lang === "tr" ? "ABC Şirketi" : "ABC Corp"} />
                <InputField label={tx.projectName} value={input.projectName} onChange={update("projectName")}
                  placeholder={lang === "tr" ? "E-ticaret Sitesi" : "E-commerce Website"} />
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 block mb-1.5">{tx.projectDesc}</label>
                <textarea
                  value={input.projectDescription}
                  onChange={(e) => update("projectDescription")(e.target.value)}
                  placeholder={tx.projectDescPlaceholder}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/20 outline-none transition-all duration-200
                    bg-white/5 border border-white/10 focus:border-violet-500/60 resize-none"
                />
              </div>
            </div>
          )}

          {/* ADIM 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-1">{tx.step2Title}</h2>
                <p className="text-sm text-white/40">{tx.step2Desc}</p>
              </div>
              <InputField
                label={tx.serviceCategory}
                value={input.serviceCategory}
                onChange={update("serviceCategory")}
                placeholder={lang === "tr" ? "ör. Web Geliştirme, Grafik Tasarım..." : "e.g. Web Development, Graphic Design..."}
                hint={lang === "tr" ? "İstediğin hizmeti serbest olarak yazabilirsin" : "Type your service freely"}
              />
              <SelectField label={tx.experienceLevel} value={input.experienceLevel}
                onChange={(v) => update("experienceLevel")(v)} options={experienceLevelOptions} hint={tx.experienceHint} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label={tx.estimatedHours} value={input.estimatedHours} onChange={update("estimatedHours")}
                  type="number" suffix={suffix.hours} min={1} hint={tx.estimatedHoursHint} />
                <InputField label={tx.deliveryDays} value={input.deliveryDays} onChange={update("deliveryDays")}
                  type="number" suffix={suffix.days} min={1} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label={tx.revisionCount} value={input.revisionCount} onChange={update("revisionCount")}
                  type="number" suffix={suffix.piece} min={0} max={10} />
                <InputField label={tx.taxRate} value={input.taxRate} onChange={update("taxRate")}
                  type="number" suffix={suffix.pct} min={0} max={100} hint={tx.taxHint} />
              </div>
            </div>
          )}

          {/* ADIM 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-1">{tx.step3Title}</h2>
                <p className="text-sm text-white/40">{tx.step3Desc}</p>
              </div>
              <div className="rounded-2xl p-4 border border-violet-500/20" style={{ background: "rgba(109,40,217,0.08)" }}>
                <p className="text-sm text-violet-300 font-medium mb-1">{tx.infoTitle}</p>
                <p className="text-xs text-white/40">{tx.infoDesc}</p>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-white/60 uppercase tracking-wider">{tx.monthlyExpenses}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <InputField label={tx.rent} value={input.monthlyRent} onChange={update("monthlyRent")}
                    type="number" suffix={lang === "tr" ? "₺" : "$"} min={0} />
                  <InputField label={tx.subscriptions} value={input.monthlySubscriptions} onChange={update("monthlySubscriptions")}
                    type="number" suffix={lang === "tr" ? "₺" : "$"} min={0} />
                  <InputField label={tx.other} value={input.monthlyOther} onChange={update("monthlyOther")}
                    type="number" suffix={lang === "tr" ? "₺" : "$"} min={0} />
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-white/60 uppercase tracking-wider">{tx.goalWork}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label={tx.desiredIncome} value={input.desiredMonthlyIncome} onChange={update("desiredMonthlyIncome")}
                    type="number" suffix={lang === "tr" ? "₺" : "$"} min={0} hint={tx.desiredIncomeHint} />
                  <InputField label={tx.profitMargin} value={input.profitMargin} onChange={update("profitMargin")}
                    type="number" suffix={suffix.pct} min={0} max={200} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label={tx.workingDays} value={input.workingDaysPerMonth} onChange={update("workingDaysPerMonth")}
                    type="number" suffix={suffix.days} min={1} max={31} />
                  <InputField label={tx.workingHours} value={input.workingHoursPerDay} onChange={update("workingHoursPerDay")}
                    type="number" suffix={suffix.hours} min={1} max={24} />
                </div>
              </div>
            </div>
          )}

          {/* ADIM 4 */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="mb-2">
                <h2 className="text-xl font-bold text-white mb-1">{tx.step4Title}</h2>
                <p className="text-sm text-white/40">
                  {input.projectName ? tx.step4DescProject(input.projectName) : tx.step4Desc}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3 font-semibold">{tx.hourlyRateLabel}</p>
                <div className="grid grid-cols-3 gap-3">
                  <ResultCard label={tx.minimum} value={fc(result.minimumHourlyRate)} description={tx.minDesc} color="orange" />
                  <ResultCard label={tx.recommended} value={fc(result.recommendedHourlyRate)} description={tx.recDesc} highlight color="violet" />
                  <ResultCard label={tx.premium} value={fc(result.premiumHourlyRate)} description={tx.premDesc} color="cyan" />
                </div>
              </div>

              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3 font-semibold">
                  {tx.projectPriceLabel(input.estimatedHours)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <ResultCard label={tx.netPrice} value={fc(result.recommendedProjectPrice)} description={tx.netPriceDesc} highlight color="violet" />
                  <ResultCard label={tx.totalWithTax(input.taxRate)} value={fc(result.projectPriceWithTax)} description={tx.totalDesc} highlight color="cyan" />
                </div>
              </div>

              <div className="rounded-2xl p-4 border border-white/5" style={{ background: "rgba(255,255,255,0.03)" }}>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3 font-semibold">{tx.analysisLabel}</p>
                <div className="space-y-2">
                  {[
                    { label: tx.monthlyExpTotal,     value: fc(result.monthlyExpenses) },
                    { label: tx.breakEven,           value: fc(result.breakEvenHourlyRate) },
                    { label: tx.profitThisProject,   value: fc(result.profitAmount) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0">
                      <span className="text-sm text-white/50">{label}</span>
                      <span className="text-sm font-semibold text-white">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleGeneratePDF} disabled={isGeneratingPDF}
                className="w-full py-4 rounded-2xl font-bold text-white transition-all duration-200
                  bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500
                  hover:shadow-xl hover:shadow-violet-500/25 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]">
                {isGeneratingPDF ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {tx.generatingPDF}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {tx.downloadPDF}
                  </span>
                )}
              </button>

              <button onClick={() => setStep(1)}
                className="w-full py-3 rounded-2xl font-medium text-white/50 hover:text-white/80 transition-colors text-sm">
                {tx.newCalc}
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        {step < 4 && (
          <div className="px-6 sm:px-8 py-4 border-t border-white/5 flex justify-between items-center">
            <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}
              className="px-5 py-2.5 rounded-xl font-medium text-sm text-white/50 hover:text-white/80 hover:bg-white/5 disabled:opacity-0 transition-all">
              {tx.back}
            </button>
            <span className="text-xs text-white/30">{step} {tx.of} 3</span>
            <button onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white transition-all
                bg-gradient-to-r from-violet-600 to-violet-500
                hover:from-violet-500 hover:to-violet-400 hover:shadow-lg hover:shadow-violet-500/25">
              {step === 3 ? tx.calculate : tx.next}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
