"use client";
import InvoiceCanvas from "@/src/components/InvoiceCanvas";
import { Skeleton } from "@/src/components/ui/skeleton";
import { Button } from "@/src/components/ui/button";
import { Suspense, useEffect, useState } from "react";
import { useInvoice } from "@/src/context/InvoiceContext";
import toast, { Toaster } from "react-hot-toast";
import { useCanvas } from "@/src/context/canvasContext";

function Invoice() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const {
    increase,
    decrease,
  } = useCanvas()

  const {
    city,
    clientName,
    object,
    designation,
    unit,
    quantity,
    unitPrice,
    totalMaterial,
    totalHT,
    amountWords,
    managerName,
    itemsArr
  } = useInvoice();

  const handleGeneratePDF = async () => {
    const date = new Date().toLocaleDateString("fr-FR");
    setLoading(true);
    try {
      const invoiceData = {
        reference: "REF2025/000215",
        type: "PROFORMA",
        city: city,
        invoiceDate: new Date().toISOString(),
        clientName: clientName,
        object: object,
        managerName: managerName,
        totalHT: totalHT,
        totalMaterial: totalMaterial,
        amountWords: amountWords,
        items:itemsArr,
      };

      const response = await fetch("/api/download-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(invoiceData),
      });

      if (!response.ok) {
        toast.error("Erreur lors du téléchargement du PDF");
      } else {
        toast.success("Your file is download successfully");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "invoice.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err?.message || "Erreur inconnue");
      console.error("Erreur fetch:", err);
    } finally {
      setLoading(false);
    }
    return;
  };

  const handlePreviewPDF = async () => {
    setLoading(true);
    try {
      const invoiceData = {
        reference: "REF2025/000215",
        type: "PROFORMA",
        city: city,
        invoiceDate: new Date().toISOString(),
        clientName: clientName,
        object: object,
        managerName: managerName,
        totalHT: totalHT,
        totalMaterial: totalMaterial,
        amountWords: amountWords,
        items: itemsArr,
      };

      const response = await fetch("/api/download-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...invoiceData, preview: true }),
      });

      if (!response.ok) {
        toast.error("Erreur lors de la génération du PDF");
      } else {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
      }
    } catch (err: any) {
      setError(err?.message || "Erreur inconnue");
      console.error("Erreur fetch:", err);
    } finally {
      setLoading(false);
    }
    return;
  };

  return (
    <div className="flex justify-center relative p-50">
      <InvoiceCanvas />
      <div className="absolute bottom-70 right-5 flex gap-2">
        <Button
          onClick={handlePreviewPDF}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          {loading ? "Génération..." : "Preview PDF"}
        </Button>
        <Button
          onClick={handleGeneratePDF}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Génération..." : "Télécharger PDF"}
        </Button>
      </div>
      {error && <div className="text-red-500 mt-4">Erreur: {error}</div>}
    </div>
  );
}

export default Invoice;
