"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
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

export interface AuthUser {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  convectionId: string | null;
}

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
  authUser: AuthUser | null;
  authLoaded: boolean;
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

interface UpdateConvectionInput {
  shop_name: string;
  province: string;
  city: string;
  address: string;
  description: string;
  bank_account: string;
}

interface VexioContextValue extends VexioState {
  refreshAuth: () => Promise<void>;
  refreshBootstrap: () => Promise<void>;
  logout: () => Promise<void>;
  setActiveConvectionId: (id: string) => void;
  placeOrder: (input: PlaceOrderInput) => Promise<{ order: Order; invoice: Invoice } | null>;
  uploadPaymentProof: (invoiceId: string, proofUrl: string) => Promise<void>;
  verifyInvoicePaid: (invoiceId: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  addProduct: (input: NewProductInput) => Promise<void>;
  updateProduct: (productId: string, input: NewProductInput) => Promise<void>;
  toggleProductActive: (productId: string) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  addFinancialRecord: (input: NewFinancialInput) => Promise<void>;
  toggleConvectionVerified: (convectionId: string) => Promise<void>;
  updateConvectionProfile: (convectionId: string, input: UpdateConvectionInput) => Promise<boolean>;
  addCategory: (name: string) => Promise<boolean>;
  deleteCategory: (categoryId: string) => Promise<boolean>;
}

const DEFAULT_STATE: VexioState = {
  authUser: null,
  authLoaded: false,
  currentRole: "CUSTOMER",
  activeConvectionId: "22222222-2222-2222-2222-222222222201",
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

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch("/api/bootstrap", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.configured && json.tablesReady && json.data) {
          setState((prev) => ({
            ...prev,
            dbConnected: true,
            convections: json.data.convections,
            categories: json.data.categories,
            products: json.data.products,
            orders: json.data.orders,
            orderItems: json.data.orderItems,
            invoices: json.data.invoices,
            financialRecords: json.data.financialRecords,
          }));
        }
      }
    } catch {
      // Keep fallback state if offline
    }
  }, []);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        const user: AuthUser | null = json.user ?? null;
        setState((prev) => ({
          ...prev,
          authUser: user,
          authLoaded: true,
          currentRole: user ? user.role : "CUSTOMER",
          activeConvectionId: user?.convectionId || prev.activeConvectionId,
        }));
        await refreshBootstrap();
        return;
      }
    } catch {
      // Ignore network error
    }
    setState((prev) => ({ ...prev, authLoaded: true }));
  }, []);

  useEffect(() => {
    refreshBootstrap();
    refreshAuth();
  }, [refreshBootstrap, refreshAuth]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setState((prev) => ({
      ...prev,
      authUser: null,
      currentRole: "CUSTOMER",
    }));
  };

  const setActiveConvectionId = (id: string) => {
    setState((prev) => ({ ...prev, activeConvectionId: id }));
  };

  const placeOrder = async (input: PlaceOrderInput) => {
    if (state.dbConnected) {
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
    }
    return null;
  };

  const uploadPaymentProof = async (invoiceId: string, proofUrl: string) => {
    if (state.dbConnected) {
      await fetch("/api/invoices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId, action: "upload_proof", payment_proof_url: proofUrl }),
      });
    }
    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              payment_status: "WAITING_VERIFICATION",
              payment_proof_url: proofUrl,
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
      }
    }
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
      }
    }
  };

  const updateProduct = async (productId: string, input: NewProductInput) => {
    if (state.dbConnected) {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: productId, ...input }),
      });
      if (res.ok) {
        const json = await res.json();
        setState((prev) => ({
          ...prev,
          products: prev.products.map((p) => (p.id === productId ? json.data : p)),
        }));
        return;
      }
    }
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === productId ? { ...p, ...input } : p)),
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
      }
    }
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

  const updateConvectionProfile = async (
    convectionId: string,
    input: UpdateConvectionInput
  ) => {
    if (state.dbConnected) {
      const res = await fetch("/api/convections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: convectionId, ...input }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      setState((prev) => ({
        ...prev,
        convections: prev.convections.map((c) => (c.id === convectionId ? json.data : c)),
      }));
      return true;
    }
    return false;
  };

  const addCategory = async (name: string) => {
    if (!state.dbConnected) return false;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) return false;
    const json = await res.json();
    setState((prev) => ({
      ...prev,
      categories: [...prev.categories, json.data],
    }));
    return true;
  };

  const deleteCategory = async (categoryId: string) => {
    if (!state.dbConnected) return false;
    const res = await fetch(`/api/categories?id=${encodeURIComponent(categoryId)}`, {
      method: "DELETE",
    });
    if (!res.ok) return false;
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== categoryId),
    }));
    return true;
  };

  return (
    <VexioContext.Provider
      value={{
        ...state,
        refreshAuth,
        refreshBootstrap,
        logout,
        setActiveConvectionId,
        placeOrder,
        uploadPaymentProof,
        verifyInvoicePaid,
        updateOrderStatus,
        addProduct,
        updateProduct,
        toggleProductActive,
        deleteProduct,
        addFinancialRecord,
        toggleConvectionVerified,
        updateConvectionProfile,
        addCategory,
        deleteCategory,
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
