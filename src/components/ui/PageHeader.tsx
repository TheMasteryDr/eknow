import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb?: { label: string; href?: string }[];
  action?: { label: string; href: string };
}

export function PageHeader({ eyebrow, title, description, breadcrumb, action }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-[#080B14] bg-dark-grid text-white">
      <div className="hero-ambient-dark pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={idx}>
                <span>/</span>
                {item.href ? (
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-slate-200">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA5FF]">
              {eyebrow}
            </p>
            <h1 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              {title}
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          </div>
          {action && (
            <div className="shrink-0">
              <Link
                href={action.href}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#4E59BE]"
              >
                {action.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
