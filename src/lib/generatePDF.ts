import { ProposalData } from "@/types";
import type { DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";

export async function generateProposalPDF(data: ProposalData): Promise<void> {
  const [{ pdf }, { default: ProposalPDF }, { createElement }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("@/components/ProposalPDF"),
    import("react"),
  ]);

  const element = createElement(ProposalPDF, { data }) as ReactElement<DocumentProps>;
  const blob = await pdf(element).toBlob();

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `teklif-${data.input.clientName || "musteri"}-${Date.now()}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
