"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type {
  Category,
  Convection,
  FinancialRecord,
  FinancialType,
  Invoice,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  UserRole,
} from "@/types/vexio";
import {
  INITIAL_CATEGORIES,
  INITIAL_CONVECTIONS,
  INITIAL_FINANCIAL_RECORDS,
  INITIAL_INVOICES,
  INITIAL_ORDER_ITEMS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from "./dummy-data";

interface PlaceOrderInput {
  productId: string;
  customerName: string;
  quantity: number;
  sizeDetail: string;
  notes: string;
}

interface NewProductInput {
  category_id: string;
  name: string;
  description: string;
  price: number;
  min_order: number;
  image_url: string;
}

interface NewFinancialInput {
  type: FinancialType;
  category: string;
  amount: number;
  description: string;
  record_date: string;
}

interface VexioState {
  currentRole: UserRole;
  activeConvectionId: string;
  dbConnected: boolean;
  convections: Convection[];
  categories: Category[];
  products: Product[];
  orders: Order[];
  orderItems: OrderItem[];
  invoices: Invoice[];
  financialRecords: FinancialRecord[];
}

interface VexioContextValue extends VexioState {
  setCurrentRole: (role: UserRole) => void;
  setActiveConvectionId: (id: string) => void;
  placeOrder: (input: PlaceOrderInput) => Promise<{ order: Order; invoice: Invoice } | null>;
  uploadPaymentProof: (invoiceId: string) => Promise<void>;
  verifyInvoicePaid: (invoiceId: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  addProduct: (input: NewProductInput) => Promise<void>;
  toggleProductActive: (productId: string) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  addFinancialRecord: (input: NewFinancialInput) => Promise<void>;
  toggleConvectionVerified: (convectionId: string) => Promise<void>;
  resetDemoData: () => void;
}

const STORAGE_KEY = "vexio_app_state_v1";

const DEFAULT_STATE: VexioState = {
  currentRole: "VENDOR",
  activeConvectionId: "conv-1",
  dbConnected: false,
  convections: INITIAL_CONVECTIONS,
  categories: INITIAL_CATEGORIES,
  products: INITIAL_PRODUCTS,
  orders: INITIAL_ORDERS,
  orderItems: INITIAL_ORDER_ITEMS,
  invoices: INITIAL_INVOICES,
  financialRecords: INITIAL_FINANCIAL_RECORDS,
};

const VexioContext = createContext<VexioContextValue | null>(null);

export function VexioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<VexioState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      try {
        const res = await fetch("/api/bootstrap", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json.configured && json.tablesReady && json.data && !cancelled) {
            const firstConvId = json.data.convections?.[0]?.id || "conv-1";
            setState((prev) => ({
              ...prev,
              dbConnected: true,
              activeConvectionId: firstConvId,
              convections: json.data.convections,
              categories: json.data.categories,
              products: json.data.products,
              orders: json.data.orders,
              orderItems: json.data.orderItems,
              invoices: json.data.invoices,
              financialRecords: json.data.financialRecords,
            }));
            setHydrated(true);
            return;
          }
        }
      } catch {
        // Fallback to localStorage below
      }

      if (cancelled) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as VexioState;
          if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.invoices)) {
            setState({ ...parsed, dbConnected: false });
          }
        }
      } catch {
        // Ignore corrupted localStorage
      }
      setHydrated(true);
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || state.dbConnected) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const setCurrentRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, currentRole: role }));
  };

  const setActiveConvectionId = (id: string) => {
    setState((prev) => ({ ...prev, activeConvectionId: id }));
  };

  const placeOrder = async (input: PlaceOrderInput) => {
    if (state.dbConnected) {
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (res.ok) {
          const json = await res.json();
          setState((prev) => ({
            ...prev,
            orders: [json.order, ...prev.orders],
            orderItems: [json.orderItem, ...prev.orderItems],
            invoices: [json.invoice, ...prev.invoices],
          }));
          return { order: json.order, invoice: json.invoice };
        }
      } catch {
        // Fall through to local fallback if network error
      }
    }

    const product = state.products.find((p) => p.id === input.productId);
    if (!product) return null;

    const now = new Date().toISOString();
    const orderNum = String(state.orders.length + 1).padStart(3, "0");
    const orderId = `ord-${Date.now()}`;
    const invoiceId = `inv-${Date.now()}`;
    const subtotal = product.price * input.quantity;

    const newOrder: Order = {
      id: orderId,
      order_code: `ORD-202611-${orderNum}`,
      customer_id: "u-cust-1",
      customer_name: input.customerName.trim() || "Andi Pratama",
      convection_id: product.convection_id,
      total_amount: subtotal,
      notes: input.notes.trim(),
      status: "PENDING",
      created_at: now,
    };

    const newItem: OrderItem = {
      id: `oi-${Date.now()}`,
      order_id: orderId,
      product_id: product.id,
      product_name: product.name,
      size_detail: input.sizeDetail.trim() || `All Size: ${input.quantity}`,
      quantity: input.quantity,
      unit_price: product.price,
      subtotal,
    };

    const newInvoice: Invoice = {
      id: invoiceId,
      invoice_number: `INV-2026-${orderNum}`,
      order_id: orderId,
      convection_id: product.convection_id,
      total_amount: subtotal,
      payment_status: "UNPAID",
      payment_proof_url: null,
      issued_at: now,
      paid_at: null,
    };

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      orderItems: [newItem, ...prev.orderItems],
      invoices: [newInvoice, ...prev.invoices],
    }));

    return { order: newOrder, invoice: newInvoice };
  };

  const uploadPaymentProof = async (invoiceId: string) => {
    if (state.dbConnected) {
      await fetch("/api/invoices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId, action: "upload_proof" }),
      });
    }

    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              payment_status: "WAITING_VERIFICATION",
              payment_proof_url: "/images/workshop-craft.webp",
            }
          : inv
      ),
    }));
  };

  const verifyInvoicePaid = async (invoiceId: string) => {
    if (state.dbConnected) {
      const res = await fetch("/api/invoices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId, action: "verify_paid" }),
      });
      if (res.ok) {
        const json = await res.json();
        setState((prev) => ({
          ...prev,
          invoices: prev.invoices.map((inv) => (inv.id === invoiceId ? json.invoice : inv)),
          orders: prev.orders.map((ord) =>
            ord.id === json.invoice.order_id && ord.status === "PENDING"
              ? { ...ord, status: "PROCESSING" }
              : ord
          ),
          financialRecords: json.financialRecord
            ? [json.financialRecord, ...prev.financialRecords]
            : prev.financialRecords,
        }));
        return;
      }
    }

    setState((prev) => {
      const target = prev.invoices.find((inv) => inv.id === invoiceId);
      if (!target || target.payment_status === "PAID") return prev;

      const now = new Date().toISOString();
      const today = now.slice(0, 10);
      const alreadyRecorded = prev.financialRecords.some((f) => f.invoice_id === invoiceId);

      const newRecord: FinancialRecord | null = alreadyRecorded
        ? null
        : {
            id: `fin-${Date.now()}`,
            convection_id: target.convection_id,
            invoice_id: target.id,
            type: "INCOME",
            category: "Penjualan",
            amount: target.total_amount,
            description: `Pelunasan otomatis ${target.invoice_number}`,
            record_date: today,
            created_at: now,
          };

      return {
        ...prev,
        invoices: prev.invoices.map((inv) =>
          inv.id === invoiceId ? { ...inv, payment_status: "PAID", paid_at: now } : inv
        ),
        orders: prev.orders.map((ord) =>
          ord.id === target.order_id && ord.status === "PENDING"
            ? { ...ord, status: "PROCESSING" }
            : ord
        ),
        financialRecords: newRecord
          ? [newRecord, ...prev.financialRecords]
          : prev.financialRecords,
      };
    });
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (state.dbConnected) {
      await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderId, status }),
      });
    }

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => (ord.id === orderId ? { ...ord, status } : ord)),
    }));
  };

  const addProduct = async (input: NewProductInput) => {
    if (state.dbConnected) {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, convection_id: state.activeConvectionId }),
      });
      if (res.ok) {
        const json = await res.json();
        setState((prev) => ({
          ...prev,
          products: [json.data, ...prev.products],
        }));
        return;
      }
    }

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      convection_id: state.activeConvectionId,
      category_id: input.category_id,
      name: input.name,
      description: input.description,
      price: input.price,
      min_order: input.min_order,
      image_url: input.image_url || "/images/online-jersey-1.webp",
      is_active: true,
      created_at: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      products: [newProd, ...prev.products],
    }));
  };

  const toggleProductActive = async (productId: string) => {
    const target = state.products.find((p) => p.id === productId);
    if (!target) return;

    if (state.dbConnected) {
      await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: productId, is_active: !target.is_active }),
      });
    }

    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, is_active: !p.is_active } : p
      ),
    }));
  };

  const deleteProduct = async (productId: string) => {
    if (state.dbConnected) {
      await fetch(`/api/products?id=${encodeURIComponent(productId)}`, {
        method: "DELETE",
      });
    }

    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const addFinancialRecord = async (input: NewFinancialInput) => {
    if (state.dbConnected) {
      const res = await fetch("/api/finance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, convection_id: state.activeConvectionId }),
      });
      if (res.ok) {
        const json = await res.json();
        setState((prev) => ({
          ...prev,
          financialRecords: [json.data, ...prev.financialRecords],
        }));
        return;
      }
    }

    const newFin: FinancialRecord = {
      id: `fin-${Date.now()}`,
      convection_id: state.activeConvectionId,
      invoice_id: null,
      type: input.type,
      category: input.category,
      amount: input.amount,
      description: input.description,
      record_date: input.record_date,
      created_at: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      financialRecords: [newFin, ...prev.financialRecords],
    }));
  };

  const toggleConvectionVerified = async (convectionId: string) => {
    const target = state.convections.find((c) => c.id === convectionId);
    if (!target) return;

    if (state.dbConnected) {
      await fetch("/api/convections", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: convectionId, is_verified: !target.is_verified }),
      });
    }

    setState((prev) => ({
      ...prev,
      convections: prev.convections.map((c) =>
        c.id === convectionId ? { ...c, is_verified: !c.is_verified } : c
      ),
    }));
  };

  const resetDemoData = () => {
    setState(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <VexioContext.Provider
      value={{
        ...state,
        setCurrentRole,
        setActiveConvectionId,
        placeOrder,
        uploadPaymentProof,
        verifyInvoicePaid,
        updateOrderStatus,
        addProduct,
        toggleProductActive,
        deleteProduct,
        addFinancialRecord,
        toggleConvectionVerified,
        resetDemoData,
      }}
    >
      {children}
    </VexioContext.Provider>
  );
}

export function useVexio() {
  const ctx = useContext(VexioContext);
  if (!ctx) {
    throw new Error("useVexio must be used within VexioProvider");
  }
  return ctx;
}
