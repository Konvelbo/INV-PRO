import { jsPDF } from "jspdf";

export type InvoiceProps = {
  reference: string;
  type: string;
  city: string;
  invoiceDate: Date | string;
  clientName: string;
  object: string;
  managerName: string;
  totalHT: number;
  totalMaterial: number;
  amountWords: string;
  pdfUrl?: string;
  createdAt?: Date;
  items: InvoiceItemProps[];
};

export type InvoiceItemProps = {
  designation: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice?: number;
};

export const generateInvoicePDF = async (
  invoiceData: InvoiceProps,
): Promise<Buffer> => {
  const {
    reference,
    city,
    clientName,
    object,
    totalMaterial,
    totalHT,
    amountWords,
    managerName,
    items,
  } = invoiceData;

  const date = new Date().toLocaleDateString("fr-FR");

  // Create PDF (A4)
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 12;

  let yPosition = 15;

  // ==================== HEADER ====================
  const paddingTop = 50; // Add padding to the top of the page
  yPosition = paddingTop;

  doc.setFontSize(18);
  doc.setFont(undefined, "bold");
  doc.text(`PROFORMA : ${reference}`, margin, yPosition);

  // Date on the right
  doc.setFontSize(11);
  doc.setFont(undefined, "normal");
  const dateText = `le ${date}`;
  const textWidth = doc.getTextWidth(dateText);
  doc.text(dateText, pageWidth - margin - textWidth, yPosition);
  yPosition += 15;

  // Divider line
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 10;

  // ==================== DELIVERY & INVOICE ADDRESS ====================
  const halfWidth = (pageWidth - 2 * margin - 1) / 2;
  
  // Delivery address box
  doc.rect(margin, yPosition, halfWidth, 20);
  doc.setFontSize(13);
  doc.text(`Delivery address : ${object}`, margin + 2, yPosition + 7);
  doc.text(city, margin + 2, yPosition + 14);

  // Invoice address box
  doc.rect(margin + halfWidth + 1, yPosition, halfWidth, 20);
  doc.text(`invoice address : ${object}`, margin + halfWidth + 3, yPosition + 7);
  doc.text(city, margin + halfWidth + 3, yPosition + 14);

  yPosition += 24;

  // ==================== CLIENT INFO ====================
  doc.rect(margin, yPosition, pageWidth - 2 * margin, 20);
  doc.setFontSize(13);
  doc.text(`Client :`, margin + 2, yPosition + 7);
  doc.text(`Objet : ${object}`, margin + 2, yPosition + 14);

  yPosition += 24;

  // ==================== ITEMS TABLE ====================
  const colWidths = {
    designation: 80,
    unite: 20,
    qte: 18,
    pu: 30,
    pt: 32,
  };

  const colX = {
    designation: margin,
    unite: margin + colWidths.designation,
    qte: margin + colWidths.designation + colWidths.unite,
    pu: margin + colWidths.designation + colWidths.unite + colWidths.qte,
    pt:
      margin +
      colWidths.designation +
      colWidths.unite +
      colWidths.qte +
      colWidths.pu,
  };

  const headerHeight = 10;
  const rowHeight = 10;

  // Header row
  doc.setFontSize(9);
  doc.setFont(undefined, "bold");

  doc.rect(colX.designation, yPosition, colWidths.designation, headerHeight);
  doc.text("DESIGNATION", colX.designation + 2, yPosition + 6.5);

  doc.rect(colX.unite, yPosition, colWidths.unite, headerHeight);
  doc.text("UNITE", colX.unite + 1, yPosition + 6.5);

  doc.rect(colX.qte, yPosition, colWidths.qte, headerHeight);
  doc.text("QTE", colX.qte + 2, yPosition + 6.5);

  doc.rect(colX.pu, yPosition, colWidths.pu, headerHeight);
  doc.text("P.U", colX.pu + 2, yPosition + 6.5);

  doc.rect(colX.pt, yPosition, colWidths.pt, headerHeight);
  doc.text("P.T", colX.pt + 2, yPosition + 6.5);

  yPosition += headerHeight;

  // Data rows
  doc.setFontSize(8);
  doc.setFont(undefined, "normal");

  if (items && items.length > 0) {
    items.forEach((item: InvoiceItemProps, index: number) => {
      if (index > 0 && index % 14 === 0) {
        doc.addPage(); // Add a new page after every 16 items
        yPosition = paddingTop; // Reset yPosition for the new page

        // Re-draw the table header on the new page
        doc.setFontSize(9);
        doc.setFont(undefined, "bold");

        doc.rect(colX.designation, yPosition, colWidths.designation, headerHeight);
        doc.text("DESIGNATION", colX.designation + 2, yPosition + 6.5);

        doc.rect(colX.unite, yPosition, colWidths.unite, headerHeight);
        doc.text("UNITE", colX.unite + 1, yPosition + 6.5);

        doc.rect(colX.qte, yPosition, colWidths.qte, headerHeight);
        doc.text("QTE", colX.qte + 2, yPosition + 6.5);

        doc.rect(colX.pu, yPosition, colWidths.pu, headerHeight);
        doc.text("P.U", colX.pu + 2, yPosition + 6.5);

        doc.rect(colX.pt, yPosition, colWidths.pt, headerHeight);
        doc.text("P.T", colX.pt + 2, yPosition + 6.5);

        yPosition += headerHeight;
      }

      const total = item.quantity * item.unitPrice;

      doc.rect(colX.designation, yPosition, colWidths.designation, rowHeight);
      doc.text(item.designation || "", colX.designation + 2, yPosition + 6.5);

      doc.rect(colX.unite, yPosition, colWidths.unite, rowHeight);
      doc.text(item.unit || "", colX.unite + 1, yPosition + 6.5);

      doc.rect(colX.qte, yPosition, colWidths.qte, rowHeight);
      doc.text(String(item.quantity || 0), colX.qte + 2, yPosition + 6.5);

      doc.rect(colX.pu, yPosition, colWidths.pu, rowHeight);
      doc.text(String(item.unitPrice || 0), colX.pu + 2, yPosition + 6.5);

      doc.rect(colX.pt, yPosition, colWidths.pt, rowHeight);
      doc.text(String(total || 0), colX.pt + 2, yPosition + 6.5);

      yPosition += rowHeight;
    });
  } else {
    // Empty row
    doc.rect(colX.designation, yPosition, colWidths.designation, rowHeight);
    doc.rect(colX.unite, yPosition, colWidths.unite, rowHeight);
    doc.rect(colX.qte, yPosition, colWidths.qte, rowHeight);
    doc.rect(colX.pu, yPosition, colWidths.pu, rowHeight);
    doc.rect(colX.pt, yPosition, colWidths.pt, rowHeight);
    yPosition += rowHeight;
  }

  yPosition += 8;

  // ==================== TOTALS ====================
  doc.setFontSize(9);
  doc.setFont(undefined, "bold");

  // Total Materiel
  doc.rect(colX.pu, yPosition, colWidths.pu, rowHeight);
  doc.text("TOTAL MATERIEL", colX.pu + 2, yPosition + 6.5);
  doc.rect(colX.pt, yPosition, colWidths.pt, rowHeight);
  doc.text(String(totalMaterial || 0), colX.pt + 2, yPosition + 6.5);
  yPosition += rowHeight;

  // Total HT
  doc.rect(colX.pu, yPosition, colWidths.pu, rowHeight);
  doc.text("TOTAL HT", colX.pu + 2, yPosition + 6.5);
  doc.rect(colX.pt, yPosition, colWidths.pt, rowHeight);
  doc.text(String(totalHT || 0), colX.pt + 2, yPosition + 6.5);

  yPosition += rowHeight + 15;

  // ==================== AMOUNT IN WORDS ====================
  doc.setFontSize(9);
  doc.setFont(undefined, "normal");
  doc.text("Arrêté la présente facture à la somme de :", margin, yPosition);
  yPosition += 8;

  doc.setFontSize(13);
  doc.setFont(undefined, "bold");
  doc.text(amountWords, margin, yPosition);

  // ==================== SIGNATURE ====================
  const signY = pageHeight - 35;
  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.text("Le Responsable", pageWidth - margin - 45, signY);

  doc.setFontSize(12);
  doc.setFont(undefined, "bold");
  doc.text(managerName, pageWidth - margin - 50, signY + 8);

  // Convert to buffer
  const pdfBytes = doc.output("arraybuffer");
  return Buffer.from(pdfBytes);
};