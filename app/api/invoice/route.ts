import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";
import { invoiceSchema } from "@/lib/zod/invoice.schema";
import { generateInvoicePDF } from "@/lib/invoice-pdf";
import streamifier from "streamifier";
import { UploadApiResponse } from "cloudinary";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = invoiceSchema.parse(body);

    const totalMaterial = data.items.reduce(
      (acc, i) => acc + i.quantity * i.unitPrice,
      0,
    );

    const invoice = await prisma.invoice.create({
      data: {
        ...data,
        invoiceDate: new Date(data.invoiceDate),
        totalHT: totalMaterial,
        totalMaterial,
        amountWords: "TROIS MILLIONS ... FCFA",
        items: {
          create: data.items.map((i) => ({
            ...i,
            totalPrice: i.quantity * i.unitPrice,
          })),
        },
      },
      include: { items: true },
    });

    // Génération PDF
    const pdfDoc = generateInvoicePDF(invoice);

    const upload = await new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "raw", folder: "invoices" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result as UploadApiResponse);
        },
      );
      streamifier.createReadStream(pdfDoc).pipe(stream);
    });

    await prisma.invoice.update({
      where: { id: invoice.id },
      data: {
        pdfUrl: upload.secure_url,
        pdfPublicId: upload.public_id,
      },
    });

    return NextResponse.json({ success: true, pdfUrl: upload.secure_url });
  } catch (error: Error | unknown) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
