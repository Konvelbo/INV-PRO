"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { InvoiceItemProps, InvoiceProps } from "@/lib/invoice-pdf";

interface InvoiceContextType {
  reference: string;
  city: string;
  setCity: (value: string) => void;
  clientName: string;
  setClientName: (value: string) => void;
  object: string;
  setObject: (value: string) => void;
  designation: string;
  setDesignation: (value: string) => void;
  unit: string;
  setUnit: (value: string) => void;
  quantity: number;
  setQuantity: (value: number) => void;
  unitPrice: number;
  setUnitPrice: (value: number) => void;
  totalPrice: number;
  setTotalPrice: (value: number) => void;
  totalMaterial: number;
  setTotalMaterial: (value: number) => void;
  totalHT: number;
  setTotalHT: (value: number) => void;
  amountWords: string;
  setAmoutWorlds: (value: string) => void;
  managerName: string;
  setManagerName: (value: string) => void;
  itemsArr: InvoiceProps[];
  setItemsArr: (value: InvoiceProps[]) => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export function InvoiceProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");
  const [object, setObject] = useState<string>("");
  const [designation, setDesignation] = useState<string>("");
  const [unit, setUnit] = useState<string>("U");
  const [quantity, setQuantity] = useState<number>(0);
  const [unitPrice, setUnitPrice] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [totalMaterial, setTotalMaterial] = useState<number>(0);
  const [totalHT, setTotalHT] = useState<number>(0);
  const [managerName, setManagerName] = useState<string>("");
  const [amountWords, setAmoutWorlds] = useState<string>("");
  const [itemsArr, setItemsArr] = useState<InvoiceProps[]>([]);
  console.log(itemsArr)

  return (
    <InvoiceContext.Provider
      value={{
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
        amountWords,
        setAmoutWorlds,
        managerName,
        setManagerName,
        itemsArr,
        setItemsArr,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}

export function useInvoice() {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error("useInvoice must be used within InvoiceProvider");
  }
  return context;
}
