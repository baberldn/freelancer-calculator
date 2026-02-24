export type Lang = "tr" | "en";

export const t = {
  tr: {
    // Meta
    siteTitle: "Freelancer Fiyat Hesaplayıcı | Türkiye'nin En İyi Teklif Aracı",
    siteDesc: "Freelancer olarak ne kadar ücret almalısın? Saatlik ücret, proje fiyatı ve profesyonel teklif PDF'i oluştur.",

    // Hero
    badge: "Türkiye'nin En İyi Freelancer Aracı",
    heroTitle1: "Ne Kadar",
    heroTitle2: "Ücret Almalısın?",
    heroDesc: "Giderlerini, deneyimini ve piyasa oranını analiz ederek gerçekçi bir fiyat belirle. Anında PDF teklif oluştur.",
    stat1Val: "10.000+", stat1Label: "Hesaplama yapıldı",
    stat2Val: "Ücretsiz", stat2Label: "Sonsuza kadar",
    stat3Val: "30 sn",   stat3Label: "Ortalama süre",
    disclaimer: "Fiyatlar Türkiye piyasa verilerine dayanmaktadır. Referans amaçlıdır.",

    // Steps
    step1: "Kişisel Bilgiler",
    step2: "Hizmet & Deneyim",
    step3: "Giderler & Hedef",
    step4: "Sonuç & Teklif",

    // Step 1
    step1Title: "Seni tanıyalım",
    step1Desc: "Teklifin üzerinde görünecek bilgileri gir.",
    fullName: "Adın Soyadın",
    email: "E-posta",
    clientName: "Müşteri / Şirket Adı",
    projectName: "Proje Adı",
    projectDesc: "Proje Açıklaması",
    projectDescPlaceholder: "Proje hakkında kısa bir açıklama yaz...",

    // Step 2
    step2Title: "Hizmet & Deneyim",
    step2Desc: "Ne yapıyorsun ve ne kadar tecrübelisin?",
    serviceCategory: "Hizmet Kategorisi",
    experienceLevel: "Deneyim Seviyesi",
    experienceHint: "Deneyim seviyeniz önerilen fiyatı etkiler.",
    estimatedHours: "Tahmini Çalışma Süresi",
    estimatedHoursHint: "Projeyi tamamlamak için gereken toplam saat",
    deliveryDays: "Teslim Süresi",
    revisionCount: "Revizyon Hakkı",
    taxRate: "KDV Oranı",
    taxHint: "Fatura kesilecekse KDV oranını gir",

    // Step 3
    step3Title: "Giderler & Hedef Geliriniz",
    step3Desc: "Gerçekçi bir fiyat çıkarmak için bu bilgiler şart.",
    infoTitle: "💡 Neden bu bilgiler?",
    infoDesc: "Giderlerini karşılayacak ve hedef gelirini sağlayacak minimum saatlik ücreti hesaplamak için kullanılıyor.",
    monthlyExpenses: "Aylık Giderler",
    rent: "Kira / Ofis",
    subscriptions: "Yazılım / Araçlar",
    other: "Diğer Giderler",
    goalWork: "Hedef & Çalışma",
    desiredIncome: "Hedef Net Aylık Gelir",
    desiredIncomeHint: "Ele geçmesini istediğin aylık tutar",
    profitMargin: "Kar Marjı",
    workingDays: "Aylık Çalışma Günü",
    workingHours: "Günlük Çalışma Saati",

    // Step 4
    step4Title: "Hesaplama Sonuçları",
    step4Desc: "Önerilen fiyatlar:",
    step4DescProject: (name: string) => `"${name}" projesi için önerilen fiyatlar:`,
    hourlyRateLabel: "Saatlik Ücret",
    minimum: "Minimum",
    recommended: "Önerilen",
    premium: "Premium",
    minDesc: "Break-even noktası",
    recDesc: "Piyasa + kar marjı",
    premDesc: "Üst segment",
    projectPriceLabel: (hours: number) => `Proje Fiyatı (${hours} saat)`,
    netPrice: "Net Proje Ücreti",
    netPriceDesc: "KDV hariç",
    totalWithTax: (rate: number) => `KDV (%${rate}) Dahil Toplam`,
    totalDesc: "Müşteriye kesilecek fatura",
    analysisLabel: "Analiz",
    monthlyExpTotal: "Aylık toplam gider",
    breakEven: "Break-even saatlik ücret",
    profitThisProject: "Bu projeden kar",
    downloadPDF: "Teklif PDF'i İndir",
    generatingPDF: "PDF Oluşturuluyor...",
    newCalc: "Yeni Hesaplama Yap",

    // Nav
    back: "← Geri",
    next: "İleri →",
    calculate: "Hesapla →",
    of: "/",

    // PDF
    pdfTitle: "PROJE TEKLIFI",
    pdfSub: "Profesyonel Freelancer Teklifi",
    pdfValidity: "Gecerlilik: 30 gun",
    pdfDate: "TARIH",
    pdfFreelancer: "FREELANCER",
    pdfClient: "MUSTERI",
    pdfProject: "Proje",
    pdfDescSection: "PROJE TANIMI",
    pdfDetailsSection: "PROJE DETAYLARI",
    pdfPricingSection: "FIYATLANDIRMA",
    pdfPricingTag: "UCRET ANALIZI",
    pdfMinRate: "Minimum Saatlik Ucret",
    pdfRecRate: "Onerilen Saatlik Ucret",
    pdfNetPrice: (h: number) => `Net Proje Ucreti (${h} saat)`,
    pdfTotal: (r: number) => `KDV (%${r}) Dahil Toplam`,
    pdfTermsSection: "ODEME KOSULLARI",
    pdfTerms: (rev: number) => [
      "Proje baslangicinda %50 on odeme alinir.",
      "Kalan %50 proje tesliminde odenir.",
      `${rev} revizyon hakki bu fiyata dahildir.`,
      "Ek revizyon talebi ayrica ucretlendirilir.",
      "Teklif gecerlilik suresi 30 gundur.",
      "Fatura mutabik kalinan tutardan sonra kesilir.",
    ],
    pdfStamp: "ONAY BEKLIYOR",
    pdfFooter: (name: string, date: string) => `${name} tarafindan hazirlandi  •  ${date}`,
    pdfBrand: "FreelancerHesap",
    pdfDetailRows: (input: PdfDetailInput) => [
      { key: "Hizmet Kategorisi", val: input.serviceCategory },
      { key: "Deneyim Seviyesi",  val: input.experienceLevel },
      { key: "Tahmini Sure",      val: `${input.estimatedHours} saat` },
      { key: "Teslim Suresi",     val: `${input.deliveryDays} is gunu` },
      { key: "Revizyon Hakki",    val: `${input.revisionCount} revizyon` },
      { key: "KDV Orani",         val: `%${input.taxRate}` },
    ],
  },

  en: {
    // Meta
    siteTitle: "Freelancer Rate Calculator | Professional Proposal Generator",
    siteDesc: "Calculate your freelance rates and generate a professional PDF proposal instantly. Free to use.",

    // Hero
    badge: "Turkey's Best Freelancer Tool",
    heroTitle1: "How Much Should",
    heroTitle2: "You Charge?",
    heroDesc: "Analyze your expenses, experience, and market rates to set a realistic price. Generate a PDF proposal instantly.",
    stat1Val: "10,000+", stat1Label: "Calculations done",
    stat2Val: "Free",    stat2Label: "Forever",
    stat3Val: "30 sec",  stat3Label: "Average time",
    disclaimer: "Prices are based on market data. For reference purposes only.",

    // Steps
    step1: "Personal Info",
    step2: "Service & Experience",
    step3: "Expenses & Goal",
    step4: "Results & Proposal",

    // Step 1
    step1Title: "Tell us about you",
    step1Desc: "This info will appear on your proposal.",
    fullName: "Full Name",
    email: "Email",
    clientName: "Client / Company Name",
    projectName: "Project Name",
    projectDesc: "Project Description",
    projectDescPlaceholder: "Write a brief description of the project...",

    // Step 2
    step2Title: "Service & Experience",
    step2Desc: "What do you do and how experienced are you?",
    serviceCategory: "Service Category",
    experienceLevel: "Experience Level",
    experienceHint: "Your experience level affects the recommended rate.",
    estimatedHours: "Estimated Hours",
    estimatedHoursHint: "Total hours needed to complete the project",
    deliveryDays: "Delivery Time",
    revisionCount: "Revision Rounds",
    taxRate: "Tax Rate",
    taxHint: "Enter tax rate if you'll be issuing an invoice",

    // Step 3
    step3Title: "Expenses & Target Income",
    step3Desc: "These are required to calculate a realistic rate.",
    infoTitle: "💡 Why do we need this?",
    infoDesc: "Used to calculate the minimum hourly rate that covers your expenses and meets your income goal.",
    monthlyExpenses: "Monthly Expenses",
    rent: "Rent / Office",
    subscriptions: "Software / Tools",
    other: "Other Expenses",
    goalWork: "Goal & Working Hours",
    desiredIncome: "Target Net Monthly Income",
    desiredIncomeHint: "The monthly amount you want to take home",
    profitMargin: "Profit Margin",
    workingDays: "Working Days / Month",
    workingHours: "Working Hours / Day",

    // Step 4
    step4Title: "Calculation Results",
    step4Desc: "Recommended rates:",
    step4DescProject: (name: string) => `Recommended rates for "${name}":`,
    hourlyRateLabel: "Hourly Rate",
    minimum: "Minimum",
    recommended: "Recommended",
    premium: "Premium",
    minDesc: "Break-even point",
    recDesc: "Market + profit margin",
    premDesc: "Top tier",
    projectPriceLabel: (hours: number) => `Project Price (${hours} hours)`,
    netPrice: "Net Project Price",
    netPriceDesc: "Excl. tax",
    totalWithTax: (rate: number) => `Total incl. Tax (${rate}%)`,
    totalDesc: "Amount to invoice client",
    analysisLabel: "Analysis",
    monthlyExpTotal: "Total monthly expenses",
    breakEven: "Break-even hourly rate",
    profitThisProject: "Profit from this project",
    downloadPDF: "Download Proposal PDF",
    generatingPDF: "Generating PDF...",
    newCalc: "New Calculation",

    // Nav
    back: "← Back",
    next: "Next →",
    calculate: "Calculate →",
    of: "/",

    // PDF
    pdfTitle: "PROJECT PROPOSAL",
    pdfSub: "Professional Freelancer Proposal",
    pdfValidity: "Valid for: 30 days",
    pdfDate: "DATE",
    pdfFreelancer: "FREELANCER",
    pdfClient: "CLIENT",
    pdfProject: "Project",
    pdfDescSection: "PROJECT DESCRIPTION",
    pdfDetailsSection: "PROJECT DETAILS",
    pdfPricingSection: "PRICING",
    pdfPricingTag: "RATE ANALYSIS",
    pdfMinRate: "Minimum Hourly Rate",
    pdfRecRate: "Recommended Hourly Rate",
    pdfNetPrice: (h: number) => `Net Project Price (${h} hours)`,
    pdfTotal: (r: number) => `Total incl. Tax (${r}%)`,
    pdfTermsSection: "PAYMENT TERMS",
    pdfTerms: (rev: number) => [
      "50% upfront payment required to start the project.",
      "Remaining 50% due upon project delivery.",
      `${rev} rounds of revisions are included in this price.`,
      "Additional revisions will be billed separately.",
      "This proposal is valid for 30 days.",
      "Invoice will be issued after final approval.",
    ],
    pdfStamp: "AWAITING APPROVAL",
    pdfFooter: (name: string, date: string) => `Prepared by ${name}  •  ${date}`,
    pdfBrand: "FreelancerCalc",
    pdfDetailRows: (input: PdfDetailInput) => [
      { key: "Service Category",  val: input.serviceCategory },
      { key: "Experience Level",  val: input.experienceLevel },
      { key: "Estimated Hours",   val: `${input.estimatedHours} hours` },
      { key: "Delivery Time",     val: `${input.deliveryDays} business days` },
      { key: "Revision Rounds",   val: `${input.revisionCount} revisions` },
      { key: "Tax Rate",          val: `${input.taxRate}%` },
    ],
  },
} as const;

export interface PdfDetailInput {
  serviceCategory: string;
  experienceLevel: string;
  estimatedHours: number;
  deliveryDays: number;
  revisionCount: number;
  taxRate: number;
}

export type Translations = typeof t.tr;
