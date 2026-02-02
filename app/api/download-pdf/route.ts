import puppeteer from "puppeteer";
import { invoiceTemplate } from "@/lib/invoice-pdf";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Validate input data
    if (!data || !data.reference || !data.clientName || !data.items) {
      throw new Error("Invalid input data. Required fields are missing.");
    }

    console.log("DATA RECEIVED:", data);

    const html = invoiceTemplate(data);

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
      },
    });
  } catch (error: any) {
    console.error("❌ PDF GENERATION ERROR:", error);

    return new Response(
      JSON.stringify({
        message: "PDF generation failed.",
        error: error?.message || "Unknown error.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
