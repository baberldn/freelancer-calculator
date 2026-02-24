import { CalculatorInput, CalculatorResult, ExperienceLevel, ServiceCategory } from "@/types";

// Deneyim seviyesine göre çarpan
const EXPERIENCE_MULTIPLIER: Record<ExperienceLevel, number> = {
  junior: 1.0,
  mid: 1.5,
  senior: 2.2,
  expert: 3.0,
};

// Hizmet kategorisine göre baz oran (TL/saat)
const CATEGORY_BASE_RATE: Record<ServiceCategory, number> = {
  "web-development": 350,
  "mobile-development": 400,
  "ui-ux-design": 300,
  "graphic-design": 200,
  "content-writing": 150,
  "seo-marketing": 250,
  "video-editing": 280,
  "social-media": 180,
  "data-analysis": 380,
  other: 200,
};

export function calculate(input: CalculatorInput): CalculatorResult {
  const {
    serviceCategory,
    experienceLevel,
    estimatedHours,
    monthlyRent,
    monthlySubscriptions,
    monthlyOther,
    desiredMonthlyIncome,
    workingDaysPerMonth,
    workingHoursPerDay,
    taxRate,
    profitMargin,
  } = input;

  // Aylık toplam gider
  const monthlyExpenses = monthlyRent + monthlySubscriptions + monthlyOther;

  // Aylık toplam hedef (gelir + gider)
  const monthlyTarget = desiredMonthlyIncome + monthlyExpenses;

  // Aylık çalışma saati
  const monthlyWorkingHours = workingDaysPerMonth * workingHoursPerDay;

  // Break-even saatlik ücret
  const breakEvenHourlyRate = monthlyTarget / monthlyWorkingHours;

  // Kategori ve deneyim bazlı ücret (serbest metin ise "other" oranı kullan)
  const categoryRate = CATEGORY_BASE_RATE[serviceCategory as ServiceCategory] ?? CATEGORY_BASE_RATE["other"];
  const experienceMultiplier = EXPERIENCE_MULTIPLIER[experienceLevel];
  const marketHourlyRate = categoryRate * experienceMultiplier;

  // Önerilen saatlik ücret (break-even ile piyasa oranının büyüğü + kar marjı)
  const baseHourlyRate = Math.max(breakEvenHourlyRate, marketHourlyRate);
  const minimumHourlyRate = Math.ceil(breakEvenHourlyRate / 50) * 50;
  const recommendedHourlyRate = Math.ceil((baseHourlyRate * (1 + profitMargin / 100)) / 50) * 50;
  const premiumHourlyRate = Math.ceil((recommendedHourlyRate * 1.5) / 50) * 50;

  // Proje fiyatı
  const baseProjectPrice = recommendedHourlyRate * estimatedHours;
  const recommendedProjectPrice = Math.ceil(baseProjectPrice / 100) * 100;
  const projectPriceWithTax = Math.ceil((recommendedProjectPrice * (1 + taxRate / 100)) / 100) * 100;

  // Kar miktarı
  const profitAmount = recommendedProjectPrice - (breakEvenHourlyRate * estimatedHours);

  return {
    minimumHourlyRate,
    recommendedHourlyRate,
    premiumHourlyRate,
    baseProjectPrice,
    recommendedProjectPrice,
    projectPriceWithTax,
    monthlyExpenses,
    breakEvenHourlyRate: Math.ceil(breakEvenHourlyRate),
    profitAmount,
  };
}

export function formatCurrency(amount: number, lang: "tr" | "en" = "tr"): string {
  const locale = lang === "en" ? "en-US" : "tr-TR";
  const currency = lang === "en" ? "USD" : "TRY";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  "web-development": "Web Geliştirme",
  "mobile-development": "Mobil Uygulama",
  "ui-ux-design": "UI/UX Tasarım",
  "graphic-design": "Grafik Tasarım",
  "content-writing": "İçerik Yazarlığı",
  "seo-marketing": "SEO & Dijital Pazarlama",
  "video-editing": "Video Düzenleme",
  "social-media": "Sosyal Medya Yönetimi",
  "data-analysis": "Veri Analizi",
  other: "Diğer",
};

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  junior: "Junior (0-2 yıl)",
  mid: "Mid-Level (2-4 yıl)",
  senior: "Senior (4-7 yıl)",
  expert: "Expert (7+ yıl)",
};
