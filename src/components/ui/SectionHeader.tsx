import { LucideIcon } from "lucide-react";

export function SectionHeader({
  icon: Icon,
  title,
  accentClass = "bg-terra-blue/40 text-terra-black",
}: {
  icon: LucideIcon;
  title: string;
  accentClass?: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div className={`p-1.5 rounded-lg ${accentClass}`}>
        <Icon size={16} strokeWidth={2.5} />
      </div>
      <h2 className="text-sm font-bold text-slate-700 uppercase tracking-widest">{title}</h2>
    </div>
  );
}
