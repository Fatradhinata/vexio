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
  placeOrder: (input: PlaceOrderInput) => { order: Order; invoice: Invoice } | null;
  uploadPaymentProof: (invoiceId: string) => void;
  verifyInvoicePaid: (invoiceId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (input: NewProductInput) => void;
  toggleProductActive: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  addFinancialRecord: (input: NewFinancialInput) => void;
  toggleConvectionVerified: (convectionId: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = "vexio_app_state_v1";

const DEFAULT_STATE: VexioState = {
  currentRole: "VENDOR",
  activeConvectionId: "conv-1",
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
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VexioState;
        if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.invoices)) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore corrupted localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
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

  const placeOrder = (input: PlaceOrderInput) => {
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

    // Auto-generate Invoice immediately when order is placed from catalog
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

  const uploadPaymentProof = (invoiceId: string) => {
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

  const verifyInvoicePaid = (invoiceId: string) => {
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
          inv.id === invoiceId
            ? { ...inv, payment_status: "PAID", paid_at: now }
            : inv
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

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => (ord.id === orderId ? { ...ord, status } : ord)),
    }));
  };

  const addProduct = (input: NewProductInput) => {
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

  const toggleProductActive = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, is_active: !p.is_active } : p
      ),
    }));
  };

  const deleteProduct = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const addFinancialRecord = (input: NewFinancialInput) => {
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

  const toggleConvectionVerified = (convectionId: string) => {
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
