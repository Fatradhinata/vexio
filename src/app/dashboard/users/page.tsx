"use client";

import { useEffect, useState } from "react";
import { Users, ShieldCheck, Store, UserCheck, Search, Phone, Mail, MapPin } from "lucide-react";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { StatsCard } from "@/components/ui/StatsCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatDateShort } from "@/lib/format";
import type { UserRole } from "@/types/vexio";

interface UserDetailRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  created_at: string;
  order_count: number;
  convection: {
    id: string;
    shop_name: string;
    province: string;
    city: string;
    address: string;
    is_verified: boolean;
  } | null;
}

export default function SuperAdminUsersPage() {
  const [users, setUsers] = useState<UserDetailRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | UserRole>("ALL");

  useEffect(() => {
    fetch("/api/users")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Gagal memuat data pengguna.");
        }
        setUsers(json.users || []);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Gagal memuat data pengguna.");
      })
      .finally(() => setLoading(false));
  }, []);

  const totalUsers = users.length;
  const vendorCount = users.filter((u) => u.role === "VENDOR").length;
  const customerCount = users.filter((u) => u.role === "CUSTOMER").length;
  const adminCount = users.filter((u) => u.role === "SUPER_ADMIN").length;

  const filteredUsers = users.filter((u) => {
    const matchRole = roleFilter === "ALL" || u.role === roleFilter;
    const q = search.trim().toLowerCase();
    if (!q) return matchRole;
    const matchText =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.phone || "").toLowerCase().includes(q) ||
      (u.convection?.shop_name || "").toLowerCase().includes(q) ||
      (u.convection?.city || "").toLowerCase().includes(q);
    return matchRole && matchText;
  });

  const roleBadgeClass = (role: UserRole) => {
    if (role === "SUPER_ADMIN") return "bg-slate-900 text-[#BDE0FF] border-slate-900";
    if (role === "VENDOR") return "bg-sky-100 text-sky-700 border-sky-200";
    return "bg-emerald-100 text-emerald-700 border-emerald-200";
  };

  return (
    <div className="space-y-6 pb-10">
      <PageHeaderBanner
        icon={Users}
        title="Detail Pengguna Platform"
        badgeText="Super Admin"
        description="Pantau seluruh akun terdaftar (Customer, Mitra Konveksi, dan Super Admin) beserta detail kontak dan usaha konveksinya."
        variant="terra"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Total Pengguna"
          value={`${totalUsers} Akun`}
          Icon={Users}
          color="text-[#57B0FF]"
          bgColor="bg-[#BDE0FF]/40"
          iconBg="bg-[#BDE0FF]"
        />
        <StatsCard
          label="Mitra Konveksi"
          value={`${vendorCount} Vendor`}
          Icon={Store}
          color="text-sky-600"
          bgColor="bg-sky-50"
          iconBg="bg-sky-200"
        />
        <StatsCard
          label="Pemesan (Customer)"
          value={`${customerCount} User`}
          Icon={UserCheck}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
          iconBg="bg-emerald-200"
        />
        <StatsCard
          label="Super Admin"
          value={`${adminCount} Developer`}
          Icon={ShieldCheck}
          color="text-slate-700"
          bgColor="bg-slate-100"
          iconBg="bg-slate-200"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, email, no. WA, nama konveksi, atau kota..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-sky-400 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["ALL", "VENDOR", "CUSTOMER", "SUPER_ADMIN"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                roleFilter === r
                  ? "bg-slate-900 text-[#BDE0FF]"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {r === "ALL" ? "Semua" : r.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <SectionHeader
        icon={Users}
        title={`Daftar Akun (${filteredUsers.length})`}
        accentClass="bg-sky-100 text-sky-700"
      />

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm font-semibold text-slate-500">
          Memuat detail pengguna...
        </div>
      ) : error ? (
        <div className="bg-rose-50 rounded-2xl border border-rose-200 p-6 text-center text-sm font-bold text-rose-600">
          {error}
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm font-semibold text-slate-500">
          Tidak ada pengguna yang cocok dengan filter.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <th className="py-3.5 px-5">Pengguna</th>
                  <th className="py-3.5 px-5">Kontak</th>
                  <th className="py-3.5 px-5">Role</th>
                  <th className="py-3.5 px-5">Detail Konveksi / Aktivitas</th>
                  <th className="py-3.5 px-5">Bergabung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-5 align-top">
                      <p className="font-bold text-slate-900">{u.name}</p>
                      <p className="text-[11px] font-mono text-slate-400 mt-0.5">{u.id}</p>
                    </td>
                    <td className="py-4 px-5 align-top space-y-1">
                      <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        {u.email}
                      </p>
                      <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {u.phone || "-"}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${roleBadgeClass(
                          u.role
                        )}`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-5 align-top">
                      {u.convection ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-xs">
                              {u.convection.shop_name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                                u.convection.is_verified
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-amber-50 text-amber-700 border-amber-200"
                              }`}
                            >
                              {u.convection.is_verified ? "Aktif" : "Pending"}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {u.convection.city}, {u.convection.province}
                          </p>
                          <p className="text-[11px] font-semibold text-sky-600">
                            {u.order_count} pesanan masuk
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-slate-500">
                          {u.role === "SUPER_ADMIN"
                            ? "Akses Developer / Platform"
                            : `${u.order_count} pesanan dibuat`}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-5 align-top text-xs font-semibold text-slate-500 whitespace-nowrap">
                      {formatDateShort(u.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
