"use client";

import { useEffect, useRef, useState } from "react";
import {
  InvoiceProps,
  InvoiceItemProps,
  generateInvoicePDF,
} from "@/lib/invoice-pdf";
import { InvoiceItemWithId, useInvoice } from "@/src/context/InvoiceContext";
import { v4 as uuidv4 } from "uuid";
import { ArrowBigDown, ArrowDown, CookingPot, Delete } from "lucide-react";
import { Button } from "./ui/button";
import ReactDOMServer from "react-dom/server";
// import { useReactToPrint } from "react-to-print";
import html2pdf from "html2pdf.js";

export default function InvoiceCanvas() {
  const divRef = useRef(null);
  const divContent = divRef.current;
  const {
    reference,
    city,
    setCity,
    clientName,
    setClientName,
    object,
    setObject,
    designation,
    setDesignation,
    unit,
    setUnit,
    quantity,
    setQuantity,
    unitPrice,
    setUnitPrice,
    totalPrice,
    setTotalPrice,
    totalMaterial,
    setTotalMaterial,
    totalHT,
    setTotalHT,
    managerName,
    setManagerName,
    amountWords,
    setAmoutWorlds,
    itemsArr,
    setItemsArr,
  } = useInvoice();

  const [newItem, setNewItem] = useState({
    designation: "",
    unit: "",
    quantity: "",
    unitPrice: "",
    totalPrice: "",
  });

  const addItem = () => {
    const itemWithId = { ...newItem, id: uuidv4() };
    setItemsArr([...itemsArr, itemWithId]);
    setNewItem({
      designation: "",
      unit: "",
      quantity: "",
      unitPrice: "",
      totalPrice: "",
    });
  };
  type updateItemProps = (
    id: string | number,
    field: string,
    value: string | number,
  ) => void;
  const updateItem: updateItemProps = (id, field, value) => {
    const updatedItems = itemsArr.map((item: InvoiceItemWithId) =>
      item.id === id ? { ...item, [field]: value } : item,
    );
    setItemsArr(updatedItems);
  };

  const deleteItem = (id: number | string) => {
    const filteredItems = itemsArr.filter(
      (item: InvoiceItemWithId) => item.id !== id,
    );
    setItemsArr(filteredItems);
  };

  const clearAllItems = () => {
    setItemsArr([]);
  };

  const opt = {
    margin: 1,
    filename: "myfile.pdf",
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
  };

  const handlePrint = () => {
     const element = document.getElementById("canvas") as HTMLDivElement

    const options = {
      margin: 10,
      filename: "facture.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().from(element).set(options).save();

    console.log(element)
  };

  return (
    <div
      ref={divRef}
      id="canvas"
      className="bg-white w-260 h-350 pt-70 px-10 text-black relative"
    >
      <div className="flex justify-between items-centerrelative w-full">
        <h1 className="underline mb-3">PROFORMA : {reference}</h1>
        <h2>
          {city} le {new Date().toLocaleDateString("fr-FR")}
        </h2>
      </div>
      <div className="border h-35 w-full">
        <div className="flex justify-between">
          <div className="border-b h-15 p-5 w-full">
            <h2>Adress de facture</h2>
          </div>
          <div className="border-b border-l h-15 p-5 w-full">
            <h2>Adress de livraison:</h2>
          </div>
        </div>
        <div className="px-5 mt-2">
          <h1>Client: {clientName}</h1>
          <h1>Object: {object}</h1>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>DESIGNATION</th>
            <th>UNIT</th>
            <th>QUANTITY</th>
            <th>U.PRICE</th>
            <th>TOTALPRICE</th>
          </tr>
        </thead>
        <tbody>
          {itemsArr.map((item: InvoiceItemWithId) => (
            <tr key={item.id}>
              <td className="relative">
                <input
                  type="text"
                  value={item.designation}
                  onChange={(e) =>
                    updateItem(item.id, "designation", e.target.value)
                  }
                  placeholder="Designation"
                  className="border-none outline-none w-90"
                />
                <CookingPot
                  id="Delete"
                  onClick={() => deleteItem(item.id)}
                  className="delete text-black px-2 py-1 absolute -left-10 bottom-2 size-10"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.unit}
                  onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                  placeholder="Unit"
                  className="border-none outline-none w-15"
                />
              </td>

              <td>
                <input
                  type="text"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, "quantity", e.target.value)
                  }
                  placeholder="Quantity"
                  className="border-none outline-none w-20"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateItem(item.id, "unitPrice", e.target.value)
                  }
                  placeholder="Unit price"
                  className="border-none outline-none w-40"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.totalPrice}
                  onChange={(e) =>
                    updateItem(item.id, "totalPrice", e.target.value)
                  }
                  placeholder="Total price"
                  className="border-none outline-none w-40"
                />
              </td>
            </tr>
          ))}
          <tr>
            <td>
              <input
                type="text"
                value={newItem.designation}
                onChange={(e) =>
                  setNewItem({ ...newItem, designation: e.target.value })
                }
                placeholder="Designation"
                className="border-none outline-none w-90"
              />
            </td>
            <td>
              <input
                type="text"
                value={newItem.unit}
                onChange={(e) =>
                  setNewItem({ ...newItem, unit: e.target.value })
                }
                placeholder="Unit"
                className="border-none outline-none w-15"
              />
            </td>
            <td>
              <input
                type="text"
                value={newItem.quantity}
                onChange={(e) =>
                  setNewItem({ ...newItem, quantity: e.target.value })
                }
                placeholder="Quantity"
                className="border-none outline-none w-20"
              />
            </td>
            <td>
              <input
                type="text"
                value={newItem.unitPrice}
                onChange={(e) =>
                  setNewItem({ ...newItem, unitPrice: e.target.value })
                }
                placeholder="Unit price"
                className="border-none outline-none w-40"
              />
            </td>
            <td>
              <input
                type="text"
                value={newItem.totalPrice}
                onChange={(e) =>
                  setNewItem({ ...newItem, totalPrice: e.target.value })
                }
                placeholder="Total price"
                className="border-none outline-none w-40"
              />
            </td>
            <ArrowDown
              onClick={addItem}
              className="uploade text-black px-2 py-1 absolute -left-10 bottom-1 size-10"
            />
          </tr>
        </tbody>
      </table>
      <Button
        onClick={clearAllItems}
        className="mt-4 p-5 bg-red-500 text-white"
      >
        Clear All Items
      </Button>
      <Button onClick={handlePrint}>Print</Button>
    </div>
  );
}
