import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { ProposalData } from "@/types";
import { formatCurrency, EXPERIENCE_LEVEL_LABELS } from "@/lib/calculator";
import { t } from "@/lib/i18n";

function safe(text: string): string {
  return text
    .replace(/İ/g, "I").replace(/Ş/g, "S").replace(/Ğ/g, "G")
    .replace(/Ü/g, "U").replace(/Ö/g, "O").replace(/Ç/g, "C")
    .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
    .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c");
}

const C = {
  violet: "#7C3AED", violetLight: "#EDE9FE", violetMid: "#C4B5FD",
  cyan: "#0891B2", cyanLight: "#E0F2FE", cyanMid: "#BAE6FD",
  dark: "#1E1B4B", gray: "#6B7280", lightGray: "#F3F4F6",
  white: "#FFFFFF", green: "#059669", purple: "#A78BFA",
};

const s = StyleSheet.create({
  page: { fontFamily: "Helvetica", backgroundColor: C.white, paddingBottom: 52 },
  header: { backgroundColor: C.violet, paddingHorizontal: 40, paddingTop: 28, paddingBottom: 24 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  headerTag: { backgroundColor: "rgba(255,255,255,0.18)", borderRadius: 4, paddingHorizontal: 7, paddingVertical: 3, marginBottom: 9, alignSelf: "flex-start" },
  headerTagText: { fontFamily: "Helvetica-Bold", color: C.white, fontSize: 6.5, letterSpacing: 1.8 },
  headerTitle: { fontFamily: "Helvetica-Bold", color: C.white, fontSize: 24, letterSpacing: -0.3 },
  headerSub: { color: "rgba(255,255,255,0.65)", fontSize: 9, marginTop: 4 },
  headerRight: { alignItems: "flex-end" },
  headerDateLbl: { color: "rgba(255,255,255,0.55)", fontSize: 7, marginBottom: 3, letterSpacing: 0.8 },
  headerDateVal: { fontFamily: "Helvetica-Bold", color: C.white, fontSize: 10 },
  headerValidity: { color: "rgba(255,255,255,0.6)", fontSize: 7.5, marginTop: 5 },
  partiesRow: { flexDirection: "row", gap: 12, paddingHorizontal: 40, marginTop: 20 },
  partyBox: { flex: 1, borderRadius: 10, padding: 14, borderWidth: 1 },
  partyLeft: { backgroundColor: C.violetLight, borderColor: C.violetMid },
  partyRight: { backgroundColor: C.cyanLight, borderColor: C.cyanMid },
  partyTag: { fontFamily: "Helvetica-Bold", fontSize: 6.5, letterSpacing: 1.8, marginBottom: 8 },
  partyTagL: { color: C.violet },
  partyTagR: { color: C.cyan },
  partyName: { fontFamily: "Helvetica-Bold", fontSize: 12, color: C.dark, marginBottom: 3 },
  partyDetail: { fontSize: 8, color: C.gray, marginBottom: 2 },
  section: { paddingHorizontal: 40, marginTop: 16 },
  sectionTitle: { fontFamily: "Helvetica-Bold", fontSize: 8.5, color: C.dark, letterSpacing: 0.8, marginBottom: 8, borderBottomWidth: 2, borderBottomColor: C.violet, paddingBottom: 4 },
  descBox: { backgroundColor: C.lightGray, borderRadius: 7, padding: 12, borderLeftWidth: 3, borderLeftColor: C.violet },
  descText: { fontSize: 8.5, color: C.gray, lineHeight: 1.6 },
  tableRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 6, paddingHorizontal: 10, borderRadius: 5 },
  tableRowEven: { backgroundColor: C.lightGray },
  tableKey: { fontSize: 8.5, color: C.gray },
  tableVal: { fontFamily: "Helvetica-Bold", fontSize: 8.5, color: C.dark },
  pricingBox: { backgroundColor: C.dark, borderRadius: 10, padding: 18 },
  pricingTag: { fontFamily: "Helvetica-Bold", fontSize: 6.5, letterSpacing: 1.8, color: C.purple, marginBottom: 12 },
  subRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.07)" },
  subKey: { fontSize: 8.5, color: "rgba(255,255,255,0.48)" },
  subVal: { fontFamily: "Helvetica-Bold", fontSize: 8.5, color: "rgba(255,255,255,0.7)" },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.1)", marginVertical: 8 },
  netRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.07)" },
  netKey: { fontSize: 9.5, color: "rgba(255,255,255,0.8)" },
  netVal: { fontFamily: "Helvetica-Bold", fontSize: 10.5, color: C.purple },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: C.violet, borderRadius: 7, paddingHorizontal: 14, paddingVertical: 12, marginTop: 10 },
  totalKey: { fontFamily: "Helvetica-Bold", fontSize: 9.5, color: "rgba(255,255,255,0.88)" },
  totalVal: { fontFamily: "Helvetica-Bold", fontSize: 16, color: C.white },
  termsBox: { backgroundColor: C.lightGray, borderRadius: 7, padding: 12 },
  termRow: { flexDirection: "row", marginBottom: 5, alignItems: "flex-start" },
  termBullet: { fontFamily: "Helvetica-Bold", width: 12, fontSize: 8.5, color: C.violet },
  termText: { flex: 1, fontSize: 8.5, color: C.gray, lineHeight: 1.5 },
  stamp: { borderWidth: 2, borderColor: C.green, borderRadius: 5, paddingHorizontal: 8, paddingVertical: 4, alignSelf: "flex-end", marginTop: 12 },
  stampText: { fontFamily: "Helvetica-Bold", fontSize: 7.5, color: C.green, letterSpacing: 1 },
  footer: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: C.dark, paddingHorizontal: 40, paddingVertical: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  footerText: { fontSize: 7.5, color: "rgba(255,255,255,0.38)" },
  footerBrand: { fontFamily: "Helvetica-Bold", fontSize: 7.5, color: C.purple },
});

export default function ProposalPDF({ data }: { data: ProposalData }) {
  const { input, result, generatedAt, lang } = data;
  const tx = t[lang];

  const dateStr = new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    day: "2-digit", month: "long", year: "numeric",
  }).format(generatedAt);

  const categoryLabel = safe(input.serviceCategory);
  const experienceLabel = safe(EXPERIENCE_LEVEL_LABELS[input.experienceLevel]);

  const details = tx.pdfDetailRows({
    serviceCategory: categoryLabel,
    experienceLevel: experienceLabel,
    estimatedHours: input.estimatedHours,
    deliveryDays: input.deliveryDays,
    revisionCount: input.revisionCount,
    taxRate: input.taxRate,
  });

  const terms = tx.pdfTerms(input.revisionCount);

  return (
    <Document
      title={safe(`${tx.pdfTitle} - ${input.projectName || input.clientName}`)}
      author={safe(input.name)}
      creator={tx.pdfBrand}
    >
      <Page size="A4" style={s.page} wrap>

        <View style={s.header}>
          <View style={s.headerRow}>
            <View>
              <View style={s.headerTag}>
                <Text style={s.headerTagText}>{tx.pdfTitle}</Text>
              </View>
              <Text style={s.headerTitle}>{safe(input.projectName || tx.pdfTitle)}</Text>
              <Text style={s.headerSub}>{tx.pdfSub}</Text>
            </View>
            <View style={s.headerRight}>
              <Text style={s.headerDateLbl}>{tx.pdfDate}</Text>
              <Text style={s.headerDateVal}>{safe(dateStr)}</Text>
              <Text style={s.headerValidity}>{tx.pdfValidity}</Text>
            </View>
          </View>
        </View>

        <View style={s.partiesRow} wrap={false}>
          <View style={[s.partyBox, s.partyLeft]}>
            <Text style={[s.partyTag, s.partyTagL]}>{tx.pdfFreelancer}</Text>
            <Text style={s.partyName}>{safe(input.name || "—")}</Text>
            <Text style={s.partyDetail}>{input.email || "—"}</Text>
            <Text style={s.partyDetail}>{categoryLabel}</Text>
          </View>
          <View style={[s.partyBox, s.partyRight]}>
            <Text style={[s.partyTag, s.partyTagR]}>{tx.pdfClient}</Text>
            <Text style={s.partyName}>{safe(input.clientName || "—")}</Text>
            <Text style={s.partyDetail}>{safe(`${tx.pdfProject}: ${input.projectName || "—"}`)}</Text>
          </View>
        </View>

        {input.projectDescription ? (
          <View style={s.section} wrap={false}>
            <Text style={s.sectionTitle}>{tx.pdfDescSection}</Text>
            <View style={s.descBox}>
              <Text style={s.descText}>{safe(input.projectDescription)}</Text>
            </View>
          </View>
        ) : null}

        <View style={s.section}>
          <Text style={s.sectionTitle}>{tx.pdfDetailsSection}</Text>
          {details.map((row, i) => (
            <View key={row.key} style={[s.tableRow, i % 2 === 0 ? s.tableRowEven : {}]} wrap={false}>
              <Text style={s.tableKey}>{row.key}</Text>
              <Text style={s.tableVal}>{row.val}</Text>
            </View>
          ))}
        </View>

        <View style={s.section} wrap={false}>
          <Text style={s.sectionTitle}>{tx.pdfPricingSection}</Text>
          <View style={s.pricingBox}>
            <Text style={s.pricingTag}>{tx.pdfPricingTag}</Text>
            <View style={s.subRow}>
              <Text style={s.subKey}>{tx.pdfMinRate}</Text>
              <Text style={s.subVal}>{formatCurrency(result.minimumHourlyRate, lang)}</Text>
            </View>
            <View style={[s.subRow, { borderBottomWidth: 0 }]}>
              <Text style={s.subKey}>{tx.pdfRecRate}</Text>
              <Text style={s.subVal}>{formatCurrency(result.recommendedHourlyRate, lang)}</Text>
            </View>
            <View style={s.divider} />
            <View style={s.netRow}>
              <Text style={s.netKey}>{tx.pdfNetPrice(input.estimatedHours)}</Text>
              <Text style={s.netVal}>{formatCurrency(result.recommendedProjectPrice, lang)}</Text>
            </View>
            <View style={s.totalRow}>
              <Text style={s.totalKey}>{tx.pdfTotal(input.taxRate)}</Text>
              <Text style={s.totalVal}>{formatCurrency(result.projectPriceWithTax, lang)}</Text>
            </View>
          </View>
        </View>

        <View style={s.section} wrap={false}>
          <Text style={s.sectionTitle}>{tx.pdfTermsSection}</Text>
          <View style={s.termsBox}>
            {terms.map((term, i) => (
              <View key={i} style={s.termRow}>
                <Text style={s.termBullet}>•</Text>
                <Text style={s.termText}>{term}</Text>
              </View>
            ))}
          </View>
          <View style={s.stamp}>
            <Text style={s.stampText}>{tx.pdfStamp}</Text>
          </View>
        </View>

        <View style={s.footer} fixed>
          <Text style={s.footerText}>{safe(tx.pdfFooter(safe(input.name), safe(dateStr)))}</Text>
          <Text style={s.footerBrand}>{tx.pdfBrand}</Text>
        </View>

      </Page>
    </Document>
  );
}
