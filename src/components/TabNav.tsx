"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type Tab = { href: string; label: string; icon?: string };

const TABS: Tab[] = [
  { href: "/reading", label: "Reading", icon: "📖" },
  { href: "/writing", label: "Writing", icon: "✍️" },
  { href: "/listening", label: "Listening", icon: "🎧" },
  { href: "/speaking", label: "Speaking", icon: "🗣️" },
  { href: "/vocabulary", label: "Vocabulary", icon: "📚" },
  { href: "/errors", label: "Errors", icon: "⚠️" },
  { href: "/search", label: "Search", icon: "🔎" },
];

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function TabNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3 sm:h-16 sm:px-6">
        <Link href="/" className="mr-1 shrink-0 text-base font-semibold sm:mr-4 sm:text-lg">
          CELPIP Prep
        </Link>

        {/* Mobile: hamburger → Sheet */}
        <div className="ml-auto md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64 p-0">
              <SheetHeader className="border-b px-4 py-4">
                <SheetTitle>CELPIP Prep</SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col gap-1 p-2">
                {TABS.map((t) => {
                  const active = isActive(pathname, t.href);
                  return (
                    <li key={t.href}>
                      <Link
                        href={t.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted text-foreground"
                        )}
                      >
                        <span aria-hidden>{t.icon}</span>
                        <span>{t.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop: horizontal pills */}
        <ScrollArea className="ml-auto hidden max-w-full whitespace-nowrap md:block">
          <div className="flex items-center gap-1">
            {TABS.map((t) => {
              const active = isActive(pathname, t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm transition",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/80 hover:bg-muted hover:text-foreground"
                  )}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </nav>
  );
}
