import Link from "next/link";

export default function FooterSection() {
  return (
    <footer className="bg-terra-black text-white py-14 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <span className="font-display font-black text-2xl uppercase tracking-tighter text-terra-blue">
            VEXIO
          </span>
          <p className="text-sm text-white/65 mt-2 max-w-md leading-relaxed">
            Platform katalog marketplace konveksi se-Indonesia dengan sistem invoice otomatis dan
            pembukuan sederhana untuk pemilik usaha konveksi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-widest text-white/80">
          <Link href="#catalog" className="hover:text-terra-blue transition-colors">
            Katalog Produk
          </Link>
          <Link href="#vendors" className="hover:text-terra-blue transition-colors">
            Mitra Konveksi
          </Link>
          <Link href="/dashboard" className="hover:text-terra-blue transition-colors">
            Dashboard Admin
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/50">
        <span>Vexio Convection Marketplace &amp; Accounting</span>
        <span>Next.js + Supabase PostgreSQL</span>
      </div>
    </footer>
  );
}
