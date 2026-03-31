import type { ReactNode } from "react";
import type { IconType }  from "react-icons";

interface SectionBadgeProps {
  icon:     IconType;
  children: ReactNode;
}

export function SectionBadge({ icon: Icon, children }: SectionBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm mb-6">
      <Icon size={14} />
      {children}
    </div>
  );
}
