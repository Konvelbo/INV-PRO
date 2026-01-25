import { generateInvoicePDF, InvoiceProps } from "@/lib/invoice-pdf";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { preview, ...invoiceData } = body;

    // Générer le PDF
    const pdfBuffer = await generateInvoicePDF(invoiceData as InvoiceProps);

    // Déterminer le type de disposition
    const disposition = preview
      ? "inline; filename=invoice.pdf"
      : "attachment; filename=invoice.pdf";

    // Retourner le PDF en tant que Uint8Array
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": disposition,
        "Content-Length": pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PDF:", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération du PDF" },
      { status: 500 },
    );
  }
}
