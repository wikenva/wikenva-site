/** @jsxImportSource @/lib/tx */
import { Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Lang; name: string }[] = [
  { value: "fr", name: "Français" },
  { value: "en", name: "English" },
  { value: "zh", name: "中文" },
];

/** Petite icône de langue. Un clic ouvre Français, English et 中文. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card-glass text-foreground"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t("Choisir la langue", "Choose language", "选择语言")}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages className="h-4 w-4" aria-hidden />
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label={t("Choisir la langue", "Choose language", "选择语言")}
          className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-2xl border border-border bg-background shadow-card"
        >
          {OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                lang={option.value}
                aria-selected={lang === option.value}
                className={cn(
                  "flex h-11 w-full items-center px-4 text-left text-sm font-semibold",
                  lang === option.value ? "text-primary" : "text-foreground",
                )}
                onClick={() => {
                  setLang(option.value);
                  setOpen(false);
                }}
              >
                {option.name}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
