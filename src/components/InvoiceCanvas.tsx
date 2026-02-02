"use client";

import { Ref, useState, useEffect } from "react";
import { InvoiceItemWithId, useInvoice } from "@/src/context/InvoiceContext";
import { UUIDTypes, v4 as uuidv4 } from "uuid";
import { ArrowDown, CookingPot } from "lucide-react";
import { Button } from "./ui/button";

export type itemsProps = {
  id: UUIDTypes;
  unit: string | number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  designation: string;
};

export default function InvoiceCanvas({
  divRef,
}: {
  divRef: Ref<HTMLDivElement>;
}) {
  const {
    reference,
    city,
    setCity,
    clientName,
    setClientName,
    object,
    setObject,
    itemsArr,
    setItemsArr,
    setTotalHT,
    totalMaterial,
    setTotalMaterial,
  } = useInvoice();

  const [newItem, setNewItem] = useState({
    designation: "",
    unit: "U",
    quantity: 0,
    unitPrice: 0,
    totalPrice: 0,
  });

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 2,
    }).format(value);

  const addItem = () => {
    const itemWithId = {
      ...newItem,
      id: uuidv4(),
      totalPrice: Number(newItem.quantity) * Number(newItem.unitPrice),
    };
    setItemsArr([...itemsArr, itemWithId]);
    setNewItem({
      designation: "",
      unit: "U",
      quantity: 0,
      unitPrice: 0,
      totalPrice: 0,
    });
  };

  // Total général (somme des totaux de lignes)
  const totalGeneral = itemsArr.reduce(
    (sum, item) => sum + Number(item.totalPrice ?? (Number(item.quantity) * Number(item.unitPrice))),
    0,
  );
  const totalMaterialGeneral = itemsArr.reduce(
    (sum, item) => sum + Number(totalMaterial ?? (Number(item.quantity))),
    0,
  );

  // Synchroniser le total global dans le contexte (totalHT / totalMaterial)
  useEffect(() => {
    if (typeof setTotalHT === "function") setTotalHT(totalGeneral);
    if (typeof setTotalMaterial === "function") setTotalMaterial(totalMaterialGeneral);
  }, [totalGeneral, totalMaterialGeneral,setTotalHT, setTotalMaterial]);
  type updateItemProps = (
    id: string | number,
    field: string,
    value: string | number,
  ) => void;
  const updateItem: updateItemProps = (id, field, value) => {
    const updatedItems = itemsArr.map((item: InvoiceItemWithId) => {
      if (item.id !== id) return item;

      const updatedItem: InvoiceItemWithId = {
        ...item,
        designation:
          field === "designation" && typeof value === "string"
            ? value
            : item.designation,
        unit:
          field === "unit" && typeof value === "string"
            ? String(value)
            : item.unit,
        quantity: field === "quantity" ? Number(value) : Number(item.quantity),
        unitPrice:
          field === "unitPrice" ? Number(value) : Number(item.unitPrice),
        totalPrice: 0,
        id: item.id,
      };

      // Recalculate totalPrice
      updatedItem.totalPrice = updatedItem.quantity * updatedItem.unitPrice;
      return updatedItem;
    });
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

  return (
    <div
      ref={divRef}
      id="canvas"
      className="bg-white w-280 h-350 pt-70 px-10 text-black relative overflow-x-hidden"
    >
      <div className="flex justify-between items-centerrelative w-full">
        <h1 className="underline mb-3">PROFORMA : {reference}</h1>
        <h2>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
            className="border-none outline-none w-35"
          />
          le {new Date().toLocaleDateString("fr-FR")}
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
          <h1>
            Client:
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="ClientName"
              className="border-none outline-none w-90 pl-2"
            />
          </h1>
          <h1>
            Object:
            <input
              type="text"
              value={object}
              onChange={(e) => setObject(e.target.value)}
              placeholder="Object"
              className="border-none outline-none w-90 pl-2"
            />
          </h1>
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
                    updateItem(item.id, "quantity", Number(e.target.value))
                  }
                  placeholder="Quantity"
                  className="border-none outline-none w-20"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={formatCurrency(item.unitPrice)}
                  onChange={(e) =>
                    updateItem(item.id, "unitPrice", Number(e.target.value))
                  }
                  placeholder="Unit price"
                  className="border-none outline-none w-40"
                />
              </td>
              <td>
                <h2>{formatCurrency(item.totalPrice)}</h2>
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
                onChange={(e) => {
                  const q = Number(e.target.value);
                  setNewItem((prev) => ({
                    ...prev,
                    quantity: q,
                    totalPrice: q * Number(prev.unitPrice),
                  }));
                }}
                placeholder="Quantity"
                className="border-none outline-none w-20"
              />
            </td>
            <td>
              <input
                type="text"
                value={newItem.unitPrice}
                onChange={(e) => {
                  const up = Number(e.target.value);
                  setNewItem((prev) => ({
                    ...prev,
                    unitPrice: up,
                    totalPrice: up * Number(prev.quantity),
                  }));
                }}
                placeholder="Unit price"
                className="border-none outline-none w-40"
              />
            </td>
            <td>
              <h2>{formatCurrency(newItem.totalPrice)}</h2>
            </td>
            <ArrowDown
              onClick={addItem}
              className="uploade text-black px-2 py-1 absolute -left-10 bottom-1 size-10"
            />
          </tr>
        </tbody>
      </table>

      <div className="mt-2 w-full flex justify-end">
        <div className="totals text-right">
          <span className="font-bold mr-4">Total général :</span>
          <span>{formatCurrency(totalGeneral)}</span>
        </div>
      </div>

      <Button
        onClick={clearAllItems}
        className="mt-4 p-5 bg-red-500 text-white"
      >
        Clear All Items
      </Button>
    </div>
  );
}
