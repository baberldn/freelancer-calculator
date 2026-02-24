export type ServiceCategory =
  | "web-development"
  | "mobile-development"
  | "ui-ux-design"
  | "graphic-design"
  | "content-writing"
  | "seo-marketing"
  | "video-editing"
  | "social-media"
  | "data-analysis"
  | "other";

export type ExperienceLevel = "junior" | "mid" | "senior" | "expert";

export interface CalculatorInput {
  // Kişisel bilgiler
  name: string;
  email: string;

  // Proje bilgileri
  projectName: string;
  clientName: string;
  serviceCategory: string; // serbest metin, hesaplama için en yakın kategori kullanılır
  projectDescription: string;

  // Çalışma süresi
  estimatedHours: number;
  experienceLevel: ExperienceLevel;

  // Giderler (aylık)
  monthlyRent: number;         // Kira / ofis
  monthlySubscriptions: number; // Yazılım abonelikleri
  monthlyOther: number;         // Diğer giderler

  // Hedef
  desiredMonthlyIncome: number;
  workingDaysPerMonth: number;
  workingHoursPerDay: number;

  // Ekstra
  taxRate: number;             // KDV % (20 varsayılan)
  profitMargin: number;        // Kar marjı %
  revisionCount: number;       // Revizyon hakkı
  deliveryDays: number;        // Teslim süresi
}

export interface CalculatorResult {
  // Saatlik ücret
  minimumHourlyRate: number;
  recommendedHourlyRate: number;
  premiumHourlyRate: number;

  // Proje ücreti
  baseProjectPrice: number;
  recommendedProjectPrice: number;
  projectPriceWithTax: number;

  // Detaylar
  monthlyExpenses: number;
  breakEvenHourlyRate: number;
  profitAmount: number;
}

export interface ProposalData {
  input: CalculatorInput;
  result: CalculatorResult;
  generatedAt: Date;
  lang: "tr" | "en";
}
