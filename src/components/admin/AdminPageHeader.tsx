import type { ReactNode } from "react";

import { navTitle } from "@/components/admin/admin-nav";
import { cn } from "@/lib/utils";

export const PAGE_TITLE_CLASS = "font-heading text-2xl tracking-tight break-words text-slate-900";

/**
 * Every admin screen's header, Selestial's PageHeader: an optional small label, the title (the
 * sidebar's label, from admin-nav.ts), a short description, and actions on the right that wrap under
 * the text on narrow screens.
 *
 * `title` overrides the sidebar label only where one list is reused under another name (Business
 * Accounts shows Bookings as "Jobs").
 */
export function AdminPageHeader({
  id,
  title,
  eyebrow,
  lead,
  actions,
  className,
}: {
  id?: string;
  title?: ReactNode;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-3", className)}>
      <div className="min-w-0 flex-[1_1_20rem]">
        {eyebrow ? <div className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-violet-600">{eyebrow}</div> : null}
        <h1 className={PAGE_TITLE_CLASS}>{title ?? (id ? navTitle(id) : null)}</h1>
        {lead ? <div className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-500">{lead}</div> : null}
      </div>
      {actions ? <div className="flex max-w-full flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
