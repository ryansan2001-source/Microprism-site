import Link from "next/link";
import { asset } from "@/lib/base";
import { APP_STORE_URL } from "@/lib/site";

const links = [
  ["/#coach", "Coach"],
  ["/#camera", "Camera"],
  ["/#studio", "Studio"],
  ["/#pricing", "Pricing"],
] as const;

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/app-icon.webp")} alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-[16px] font-semibold tracking-tight text-paper max-[359px]:sr-only">
            Microprism
          </span>
        </Link>
        <div className="flex items-center gap-3 text-[15px] min-[360px]:gap-6 text-fog">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="hidden transition-colors hover:text-paper md:inline"
            >
              {label}
            </Link>
          ))}
          <Link href="/support/" className="py-2 transition-colors hover:text-paper">
            Support
          </Link>
          <a href={APP_STORE_URL} className="button button-small">
            Get the app
          </a>
        </div>
      </nav>
    </header>
  );
}
