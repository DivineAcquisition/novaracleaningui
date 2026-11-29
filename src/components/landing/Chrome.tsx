"use client";

// Page chrome and the interactive bits shared by server sections: header,
// "get my price" button, and the phone-only call / price bar.

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowsClockwise,
  Bed,
  Briefcase,
  Buildings,
  CaretDown,
  ClipboardText,
  Key,
  List,
  ListChecks,
  Path,
  Phone,
  Question,
  SealCheck,
  Sparkle,
  SprayBottle,
  Truck,
  X,
  type Icon as PhosphorIcon,
} from "@phosphor-icons/react";
import { RiPhoneLine } from "@/components/icons";
import { INBOUND_PHONE } from "@/config/brand-config";
import { MENUS, NAV, PROMO } from "@/lib/landing/content";
import { BOOK_PATH } from "@/lib/landing/links";
import { cn } from "@/lib/utils";
import { scrollToBooking } from "./motion";
import { btnOutline, btnPrimary, gutter } from "./primitives";

export function PriceButton({ children, variant = "primary", className }: { children: ReactNode; variant?: "primary" | "outline"; className?: string }) {
  return (
    <button type="button" onClick={scrollToBooking} className={cn(variant === "primary" ? btnPrimary : btnOutline, className)}>
      {children}
    </button>
  );
}

const MENU_ICONS: Record<string, PhosphorIcon> = {
  sparkles: Sparkle,
  spray: SprayBottle,
  truck: Truck,
  repeat: ArrowsClockwise,
  list: ListChecks,
  bed: Bed,
  key: Key,
  building: Buildings,
  clipboard: ClipboardText,
  route: Path,
  shield: SealCheck,
  phone: Phone,
  help: Question,
  briefcase: Briefcase,
};

/** The Thanksgiving promo strip, shared by the marketing site and the booking flow. */
export function PromoBanner({ showCta = true }: { showCta?: boolean }) {
  if (!PROMO.active) return null;
  return (
    <div className="bg-[#16043F] px-4 py-2 text-center text-[13.5px] text-white">
      <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
        <span aria-hidden="true">🦃</span>
        <strong className="font-semibold">{PROMO.text}</strong>
        {showCta ? (
          <a href={BOOK_PATH} className="inline-flex items-center gap-1 font-medium text-[#C9B6FF] underline-offset-4 hover:text-white hover:underline">
            {PROMO.cta}
            <ArrowRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          </a>
        ) : null}
      </span>
    </div>
  );
}

/** Logo and the full company name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/novara-logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-[10px]" />
      <span className="whitespace-nowrap text-[17px] font-semibold tracking-[-0.02em] text-ink">Novara Cleaning</span>
    </span>
  );
}

/** Selestial's menu item: a bordered lavender icon tile, the title, and one line of description. */
function MenuItemLink({ item, onNavigate }: { item: (typeof MENUS)[number]["items"][number]; onNavigate?: () => void }) {
  const Icon = MENU_ICONS[item.icon] ?? Sparkle;
  const external = item.href.startsWith("http");
  return (
    <a
      href={item.href}
      onClick={onNavigate}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={cn("flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F6F5F9] focus-visible:bg-[#F6F5F9]", focusRing)}
    >
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-[#6810FE]/20 bg-[#6810FE]/[0.08] text-[#5A0BE6]">
        <Icon className="size-[18px]" weight="duotone" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
          {item.title}
          {external ? <ArrowUpRight className="size-3.5 text-ink-muted" aria-hidden="true" /> : null}
        </span>
        <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">{item.body}</span>
      </span>
    </a>
  );
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[#6810FE]/60";
/** Selestial's gradient primary for the header, in Novara purple. */
const navPrimary =
  "inline-flex h-10 items-center justify-center rounded-xl border border-[#3809A0]/40 bg-gradient-to-b from-[#8E5BFF] via-[#6810FE] to-[#5A0BE6] px-4 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_-12px_rgba(104,16,254,0.85)] transition hover:from-[#9F75FF] hover:via-[#7A2BFF] hover:to-[#5A0BE6]";

/**
 * The public site's header, built like Selestial's (selestial.io): a floating bar that turns to frosted
 * glass once the page scrolls; menus that open on hover with a mouse and on click or Enter everywhere,
 * each item with an icon and a line of description; a full-screen menu on phones. Escape closes any menu
 * and nothing moves for people who ask for reduced motion.
 *
 * `withMenus` adds the dropdown nav. `bookHref` is where "Book now" goes: the ZIP form on try by default,
 * the try site from the main novaracleaning.com home page.
 */
export function SiteHeader({ withMenus = false, bookHref = BOOK_PATH }: { withMenus?: boolean; bookHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // The open desktop menu ("" = none). Controlled so Escape closes it from anywhere, as on Selestial,
  // not only while keyboard focus is inside the menu.
  const [openMenu, setOpenMenu] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu("");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    // A page opened part-way down gets the glass at once.
    const first = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-md bg-white px-3 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <PromoBanner />
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 rounded-2xl pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none sm:pl-5",
            scrolled || mobileOpen
              ? "border border-line bg-white/80 shadow-[0_18px_50px_-30px_rgba(33,26,53,0.45)] backdrop-blur-xl"
              : "border border-transparent",
          )}
        >
          <Link href="/" aria-label="Novara Cleaning home" onClick={() => setMobileOpen(false)} className={cn("flex shrink-0 items-center rounded-md", focusRing)}>
            <BrandMark />
          </Link>

          {withMenus ? (
            <NavigationMenu.Root value={openMenu} onValueChange={setOpenMenu} className="relative hidden lg:block" delayDuration={80} aria-label="Main">
              <NavigationMenu.List className="flex items-center gap-0.5">
                {MENUS.map((menu) => (
                  <NavigationMenu.Item key={menu.label} value={menu.label}>
                    <NavigationMenu.Trigger className={cn("group flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink data-[state=open]:bg-[#F6F5F9] data-[state=open]:text-ink", focusRing)}>
                      {menu.label}
                      <CaretDown className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </NavigationMenu.Trigger>
                    <NavigationMenu.Content className="absolute left-0 top-0 w-[420px] p-2">
                      <ul className="grid gap-0.5">
                        {menu.items.map((item) => (
                          <li key={item.title}>
                            <NavigationMenu.Link asChild>
                              <MenuItemLink item={item} />
                            </NavigationMenu.Link>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenu.Content>
                  </NavigationMenu.Item>
                ))}
              </NavigationMenu.List>
              <div className="absolute left-1/2 top-full flex -translate-x-1/2 justify-center pt-3">
                <NavigationMenu.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] overflow-hidden rounded-2xl border border-line bg-white/95 shadow-[0_30px_70px_-30px_rgba(33,26,53,0.45),0_0_0_1px_rgba(104,16,254,0.04)] backdrop-blur-xl transition-[width,height] duration-200 motion-reduce:transition-none" />
              </div>
            </NavigationMenu.Root>
          ) : null}

          <div className="flex items-center gap-1.5">
            <a href={INBOUND_PHONE.tel} className={cn("hidden h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-ink xl:inline-flex", focusRing)}>
              <Phone className="size-4 text-[#6810FE]" weight="duotone" aria-hidden="true" />
              {INBOUND_PHONE.display}
            </a>
            <Link href="/auth" className={cn("hidden h-10 items-center rounded-xl px-3.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:inline-flex", focusRing)}>
              {NAV.signIn}
            </Link>
            <a href={bookHref} data-cta-position="nav" className={cn(navPrimary, "hidden sm:inline-flex", focusRing)}>
              Book now
            </a>
            {withMenus ? (
              <button
                type="button"
                className={cn("flex size-10 items-center justify-center rounded-xl text-ink hover:bg-[#F6F5F9] lg:hidden", focusRing)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X className="size-5" /> : <List className="size-5" />}
              </button>
            ) : (
              <a href={INBOUND_PHONE.tel} aria-label={`Call ${INBOUND_PHONE.display}`} className={cn("flex size-10 items-center justify-center rounded-xl text-[#6810FE] hover:bg-[#F6F5F9] sm:hidden", focusRing)}>
                <Phone className="size-5" weight="duotone" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {withMenus && mobileOpen ? (
        // Selestial's phone menu: full screen, every group open, the primary action at the end.
        <div id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto bg-white/[0.97] px-4 pb-10 pt-24 backdrop-blur-xl lg:hidden">
          <nav aria-label="Menu" className="mx-auto grid max-w-md gap-7">
            {MENUS.map((menu) => (
              <div key={menu.label}>
                <p className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A0BE6]">{menu.label}</p>
                <ul className="grid gap-0.5">
                  {menu.items.map((item) => (
                    <li key={item.title}>
                      <MenuItemLink item={item} onNavigate={() => setMobileOpen(false)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid gap-2">
              <a href={bookHref} onClick={() => setMobileOpen(false)} className={cn(navPrimary, "h-12 w-full text-[15px]", focusRing)}>
                Book now
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a href={INBOUND_PHONE.tel} className={cn("flex h-12 items-center justify-center gap-1.5 rounded-xl border border-line bg-white text-[15px] font-medium text-ink", focusRing)}>
                  <Phone className="size-4 text-[#6810FE]" weight="duotone" aria-hidden="true" />
                  Call
                </a>
                <Link href="/auth" onClick={() => setMobileOpen(false)} className={cn("flex h-12 items-center justify-center rounded-xl border border-line bg-white text-[15px] font-medium text-ink", focusRing)}>
                  {NAV.signIn}
                </Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}

export function StickyMobileBar() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const form = document.getElementById("get-price");
    if (!form || typeof IntersectionObserver === "undefined") {
      setHidden(false);
      return;
    }
    const io = new IntersectionObserver((entries) => setHidden(entries.some((e) => e.isIntersecting)), { threshold: 0.1 });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.5fr] gap-2 border-t border-line bg-white/95 px-3 pt-2 backdrop-blur transition-transform duration-200 md:hidden",
        "pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        hidden ? "translate-y-full" : "translate-y-0",
      )}
      aria-hidden={hidden}
    >
      <a href={INBOUND_PHONE.tel} tabIndex={hidden ? -1 : 0} className={cn(btnOutline, "h-12")}>
        <RiPhoneLine className="h-5 w-5 text-[#6810FE]" aria-hidden="true" />
        Call
      </a>
      <button type="button" tabIndex={hidden ? -1 : 0} onClick={scrollToBooking} className={cn(btnPrimary, "h-12")}>
        {NAV.cta}
      </button>
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => {
        void import("@/components/compliance/CookieNotice").then((m) => m.openCookieSettings());
      }}
      className="text-[14px] text-ink-muted hover:text-ink"
    >
      Cookie settings
    </button>
  );
}
