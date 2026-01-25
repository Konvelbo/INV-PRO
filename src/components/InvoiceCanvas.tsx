"use client";

import { useEffect, useRef } from "react";
import { InvoiceProps, InvoiceItemProps, generateInvoicePDF } from "@/lib/invoice-pdf";
import { useInvoice } from "../context/InvoiceContext";

export default function InvoiceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
    const {
      reference,
      city,
      clientName,
      object,
      designation,
      unit,
      quantity,
      unitPrice,
      totalPrice,
      totalMaterial,
      totalHT,
      amountWords,
      managerName,
      itemsArr
    } = useInvoice();

    const invoiceItems = [{designation, quantity, unit, unitPrice, totalPrice}]
    const date = new Date().toLocaleDateString('fr-FR')
    // console.log(date)

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Taille A4 approx
    canvas.width = 794;
    canvas.height = 1123;

    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#000";
    ctx.font = "bold 16px Arial";
    ctx.fillText(`PROFORMA : ${reference}`, 40, 50);

    ctx.font = "12px Arial";
    ctx.fillText(`${city} le ${date}`, canvas.width - 250, 50);

    // Infos client
    ctx.strokeRect(40, 80, canvas.width - 80, 80);
    ctx.strokeRect(40, 80, canvas.width - 80, 30);
    ctx.beginPath();
    ctx.moveTo(400, 110);
    ctx.lineTo(400, 80);
    ctx.stroke();

    ctx.fillText(`Client : ${clientName}`, 50, 130);
    ctx.fillText(`Objet : ${object}`, 50, 150);
    ctx.font = "17px Arial bold"
    ctx.fillText(`Delivery address : ${object}`, 50, 100);
    ctx.fillText(`invoice address : ${object}`, 412, 100);

    // Tableau
    let startY = 190;

    const columns = [
      { title: "DESIGNATION", x: 40, width: 280 },
      { title: "UNITE", x: 320, width: 60 },
      { title: "QTE", x: 380, width: 60 },
      { title: "P.U", x: 440, width: 120 },
      { title: "P.T", x: 560, width: 150 },
    ];

    ctx.font = "bold 11px Arial";

    columns.forEach((col) => {
      ctx.strokeRect(col.x, startY, col.width, 30);
      ctx.fillText(col.title, col.x + 5, startY + 20);
    });

    startY += 30;
    ctx.font = "11px Arial";

    itemsArr.forEach((item) => {
      console.log(item)
      const total = item.quantity * item.unitPrice;

      const row = [
        item.designation,
        item.unit,
        `${item.quantity}`,
        `${item.unitPrice}`,
        `${item.totalPrice}`,
        `${total}`,
      ];

      columns.forEach((col, i) => {
        ctx.strokeRect(col.x, startY, col.width, 28);
        ctx.fillText(row[i], col.x + 5, startY + 18);
      });

      startY += 28;
    });

    // Totaux
    startY += 20;
    ctx.font = "bold 12px Arial";

    ctx.strokeRect(440, startY, 120, 30);
    ctx.strokeRect(560, startY, 150, 30);
    ctx.fillText("TOTAL MATERIEL", 445, startY + 20);
    ctx.fillText(`${totalMaterial}`, 565, startY + 20);

    startY += 30;

    ctx.strokeRect(440, startY, 120, 30);
    ctx.strokeRect(560, startY, 150, 30);
    ctx.fillText("TOTAL HT", 445, startY + 20);
    ctx.fillText(`${totalHT}`, 565, startY + 20);

    // Montant en lettres
    startY += 50;
    ctx.font = "11px Arial";
    ctx.fillText("Arrêté la présente facture à la somme de :", 40, startY);
    startY += 30;
    ctx.font = "italic 25px Arial";
    ctx.fillText(amountWords, 40, startY);

    // Signature
    ctx.font = "12px Arial";
    ctx.fillText("Le Responsable", canvas.width - 200, startY + 80);
    ctx.font = "bold 18px Arial";
    ctx.fillText(`${managerName}`, canvas.width - 240, startY + 110);

    // A revoir
    canvas.toBlob((blob) => {
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      // window.open(url);
    });
  }, [invoiceItems]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        border: "1px solid #ccc",
        maxWidth: "100%",
        background: "#fff",
      }}
    />
  );
}
