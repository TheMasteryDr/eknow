import Link from "next/link";
import { ArrowRight, Calculator, Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white bg-institutional-grid px-4 py-20">
      <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center sm:p-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3A4392]">
          Error 404 · Route Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#0F172A]">
          This Page Could Not Be Located.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The resource or link you followed may have moved during our website rebuild. Navigate back to our academy,
          trading tools, or homepage below.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2B3375]"
          >
            <Home className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/academy"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-[#F5F7FC] px-5 py-2.5 text-sm font-medium text-[#0F172A] hover:border-[#3A4392]"
          >
            <Compass className="h-4 w-4 text-[#3A4392]" />
            Explore Academy
          </Link>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <Link
            href="/tools/position-size-calculator"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:underline"
          >
            <Calculator className="h-3.5 w-3.5" />
            Launch Position Size Calculator
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
