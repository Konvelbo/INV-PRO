"use client";

import {
  FileText,
  History,
  LayoutDashboard,
  Target,
  ArrowLeft,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Textarea } from "./ui/textarea";
import { useInvoice } from "@/src/context/InvoiceContext";

// Menu items.
const items = [
  {
    title: "Dashbard",
    url: "#",
    icon: LayoutDashboard,
  },
  {
    title: "Invoice",
    url: "/invoice",
    icon: FileText,
  },
  {
    title: "History",
    url: "#",
    icon: History,
  },
  {
    title: "Product Insight",
    url: "#",
    icon: Target,
  },
];

export function AppSidebar() {
  const {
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
    setItemsArr
  } = useInvoice();
  const [invoiceHeaderBool, setInvoiceHeaderBool] = useState<boolean>(false);
  const [itemsBool, setItemsBool] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);
  const [addItems, setAddItems] = useState<object>({});


  // Restaurer l'état depuis localStorage au montage
  useEffect(() => {
    setIsClient(true);
    const savedInvoiceHeaderBool = localStorage.getItem("invoiceHeaderBool");
    if (savedInvoiceHeaderBool) {
      setInvoiceHeaderBool(JSON.parse(savedInvoiceHeaderBool));
    }
  }, []);

  // Sauvegarder invoiceHeaderBool dans localStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem(
        "invoiceHeaderBool",
        JSON.stringify(invoiceHeaderBool),
      );
    }
  }, [invoiceHeaderBool, isClient]);


  const renderContent = () => {
    if (!isClient) {
      return null;
    }

    if (itemsBool) {
      return (
        <>
          <SidebarGroup>
            <div className="flex space-5 items-center">
              <ArrowLeft onClick={() => setItemsBool(false)} size="18" />
              <SidebarGroupLabel>Invoice content</SidebarGroupLabel>
            </div>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-5 pt-5">
                <Label htmlFor="designation">Desgnation</Label>
                <Textarea
                  id="designation"
                  name="designation"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="Designation . . ."
                  className="resize-none h-30"
                />

                <div className="grid grid-cols-2 grid-rows-2 space-x-5 space-y-5">
                  <label className="space-y-3" htmlFor="unit">
                    <h1>Unit ( default: U )</h1>
                    <Input id="unit" name="unit" placeholder="Unit . . . " />
                  </label>

                  <label className="space-y-3" htmlFor="Quantity">
                    <h1>Quantité</h1>
                    <Input
                      id="Qunatity"
                      name="Quantity"
                      onChange={(e)=> {
                        if(e.target.value === '') {
                          setQuantity(0)
                        }
                        if (Number(e.target.value)) {
                          setQuantity(Number(e.target.value))
                        }
                      }}
                      placeholder="Quantity . . . "
                    />
                  </label>

                  <label className="space-y-3" htmlFor="Unit_price">
                    <h1>Unit price</h1>
                    <Input
                      id="Unit_price"
                      name="Unit_price"
                      onChange={(e)=> {
                        if(e.target.value === '') {
                          setUnitPrice(0)
                        }
                        if (Number(e.target.value)) {
                          setUnitPrice(Number(e.target.value))
                        }
                      }}
                      placeholder="Unit price . . . "
                    />
                  </label>

                  <label className="space-y-3" htmlFor="total_price">
                    <h1>Total price</h1>
                    <Input
                      id="total_price"
                      name="total_price"
                      onChange={(e)=> {
                        if(e.target.value === '') {
                          setTotalPrice(0)
                        }
                        if (Number(e.target.value)) {
                          setTotalPrice(Number(e.target.value))
                        }
                      }}
                      placeholder="Total price . . . "
                    />
                  </label>

                  <label className="space-y-3 float-center" htmlFor="total_material">
                    <h1>Total material</h1>
                    <Input
                      id="total_material"
                      name="total_material"
                      onChange={(e)=> {
                        if(e.target.value === '') {
                          setTotalMaterial(0)
                        }
                        if (Number(e.target.value)) {
                          setTotalMaterial(Number(e.target.value))
                        }
                      }}
                      placeholder="Total material . . . "
                    />
                  </label>

                  <label className="space-y-3 col-span-2" htmlFor="total_ht">
                    <h1>Total HT</h1>
                    <Input
                      id="total_ht"
                      name="total_ht"
                      onChange={(e)=> {
                        if(e.target.value === '') {
                          setTotalHT(0)
                        }
                        if (Number(e.target.value)) {
                          setTotalHT(Number(e.target.value))
                        }
                      }}
                      placeholder="Total HT . . . "
                    />
                  </label>

                  <label className="space-y-3 col-span-2" htmlFor="word_amount">
                    <h1>Word amount</h1>
                    <Input
                      id="word_amount"
                      name="word_amount"
                      onChange={(e)=> setAmoutWorlds(e.target.value)}
                      placeholder="Word amount . . . "
                    />
                  </label>
                </div>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <div className="absolute bottom-20 w-full px-5">
            <Button
              onClick={handleItems}
              className="w-full py-6 !hover:bg-secondary !hover:text-secondary-foreground"
            >
              Add Items
            </Button>
          </div>
        </>
      );
    }

    if (invoiceHeaderBool) {
      return (
        <>
          <SidebarGroup>
            <div className="flex space-5 items-center">
              <Link href="/">
                <ArrowLeft
                  onClick={() => setInvoiceHeaderBool(false)}
                  size="18"
                />
              </Link>
              <SidebarGroupLabel>Invoice header</SidebarGroupLabel>
            </div>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-5 pt-5">
                <div className="flex flex-col space-y-3">
                  <Label htmlFor="City">City</Label>
                  <Input
                    id="city"
                    name="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City . . ."
                    required
                  />
                </div>

                <div className="flex flex-col space-y-3">
                  <Label htmlFor="clientName">Client name</Label>
                  <Input
                    id="clientName"
                    name="clientName"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Client name . . ."
                    required
                  />
                </div>

                <div className="flex flex-col space-y-3">
                  <Label htmlFor="object">Object</Label>
                  <Input
                    id="object"
                    name="object"
                    value={object}
                    onChange={(e) => setObject(e.target.value)}
                    placeholder="Object . . ."
                    required
                  />
                </div>

                <div className="flex flex-col space-y-3">
                  <Label htmlFor="manager_name">Manager name</Label>
                  <Input
                    id="manager_name"
                    name="manager_name"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="manager name . . ."
                    required
                  />
                </div>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <div className="absolute bottom-20 w-full px-5">
            <Button
              onClick={() => setItemsBool(true)}
              className="w-full py-6 !hover:bg-secondary !hover:text-secondary-foreground"
            >
              Content
            </Button>
          </div>
        </>
      );
    }

    return (
      <>
        <Link href="#" />
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      onClick={() => {
                        if (item.title === "Invoice") {
                          setInvoiceHeaderBool(true);
                        }
                      }}
                      href={item.url}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="absolute bottom-20 w-full px-5">
          <Link href="/invoice">
            <Button
              onClick={() => {
                setInvoiceHeaderBool(true);
              }}
              className="w-full py-6"
            >
              Create Invoice
            </Button>
          </Link>
        </div>
      </>
    );
  };

  return (
    <Sidebar>
      <SidebarContent>{renderContent()}</SidebarContent>
    </Sidebar>
  );
}
