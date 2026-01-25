"use server";
import { InvoiceProps } from "@/lib/invoice-pdf";
import axios from "axios";

export default async function Data(data: InvoiceProps) {
  const res = await axios.post("/api/invoices", data);

  window.open(res.data.pdfUrl, "_blank");
}
