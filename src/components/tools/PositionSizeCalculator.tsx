"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ACCOUNT_CURRENCIES,
  AccountCurrency,
  calculatePositionSize,
  getSuggestedConversionRate,
  INSTRUMENT_PRESETS,
} from "@/lib/calculator";
import { AlertTriangle, ArrowRight, Calculator, Info, RotateCcw, SlidersHorizontal } from "lucide-react";

interface PositionSizeCalculatorProps {
  compact?: boolean;
}

export function PositionSizeCalculator({ compact = false }: PositionSizeCalculatorProps) {
  const [accountCurrency, setAccountCurrency] = useState<AccountCurrency>("USD");
  const [accountBalance, setAccountBalance] = useState<string>("5000");
  const [riskPercent, setRiskPercent] = useState<string>("1");
  const [instrumentSymbol, setInstrumentSymbol] = useState<string>("EURUSD");

  const activePreset = useMemo(
    () => INSTRUMENT_PRESETS.find((p) => p.symbol === instrumentSymbol) ?? INSTRUMENT_PRESETS[0],
    [instrumentSymbol]
  );

  const [entryPrice, setEntryPrice] = useState<string>(String(activePreset.defaultEntry));
  const [stopLossPrice, setStopLossPrice] = useState<string>(String(activePreset.defaultStopLoss));
  const [contractSize, setContractSize] = useState<string>(String(activePreset.defaultContractSize));
  const [pipSize, setPipSize] = useState<string>(String(activePreset.defaultPipSize));
  const [conversionRate, setConversionRate] = useState<string>("1");
  const [showBrokerSpecs, setShowBrokerSpecs] = useState<boolean>(!compact);

  function handleInstrumentChange(newSymbol: string) {
    const preset = INSTRUMENT_PRESETS.find((p) => p.symbol === newSymbol) ?? INSTRUMENT_PRESETS[0];
    setInstrumentSymbol(preset.symbol);
    setEntryPrice(String(preset.defaultEntry));
    setStopLossPrice(String(preset.defaultStopLoss));
    setContractSize(String(preset.defaultContractSize));
    setPipSize(String(preset.defaultPipSize));
    const suggested = getSuggestedConversionRate(preset.quoteCurrency, accountCurrency, preset.defaultEntry);
    setConversionRate(String(suggested.rate));
  }

  function handleCurrencyChange(newCurrency: AccountCurrency) {
    setAccountCurrency(newCurrency);
    const suggested = getSuggestedConversionRate(
      activePreset.quoteCurrency,
      newCurrency,
      Number(entryPrice) || activePreset.defaultEntry
    );
    setConversionRate(String(suggested.rate));
  }

  function handleReset() {
    setAccountCurrency("USD");
    setAccountBalance("5000");
    setRiskPercent("1");
    handleInstrumentChange("EURUSD");
  }

  const currencySymbol =
    ACCOUNT_CURRENCIES.find((c) => c.code === accountCurrency)?.symbol ?? accountCurrency;

  const conversionInfo = getSuggestedConversionRate(
    activePreset.quoteCurrency,
    accountCurrency,
    Number(entryPrice) || activePreset.defaultEntry
  );

  const output = useMemo(
    () =>
      calculatePositionSize({
        accountCurrency,
        accountBalance: Number(accountBalance),
        riskPercent: Number(riskPercent),
        instrument: activePreset.symbol,
        quoteCurrency: activePreset.quoteCurrency,
        entryPrice: Number(entryPrice),
        stopLossPrice: Number(stopLossPrice),
        contractSize: Number(contractSize),
        pipSize: Number(pipSize),
        quoteToAccountRate: Number(conversionRate),
      }),
    [accountCurrency, accountBalance, riskPercent, activePreset, entryPrice, stopLossPrice, contractSize, pipSize, conversionRate]
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3A4392]/20 bg-[#EEF1FB] text-[#3A4392]">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">Position Size Calculator</h3>
            <p className="text-xs text-slate-500">
              Broker-configurable risk sizing for Major FX pairs and Spot Gold (XAUUSD)
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-[#3A4392] hover:text-[#3A4392] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-currency" className="block text-xs font-semibold text-slate-700">
                Account Currency
              </label>
              <select
                id="calc-currency"
                value={accountCurrency}
                onChange={(e) => handleCurrencyChange(e.target.value as AccountCurrency)}
                className="ek-input mt-1.5"
              >
                {ACCOUNT_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="calc-instrument" className="block text-xs font-semibold text-slate-700">
                Trading Instrument
              </label>
              <select
                id="calc-instrument"
                value={instrumentSymbol}
                onChange={(e) => handleInstrumentChange(e.target.value)}
                className="ek-input mt-1.5"
              >
                {INSTRUMENT_PRESETS.map((p) => (
                  <option key={p.symbol} value={p.symbol}>
                    {p.label} ({p.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-balance" className="block text-xs font-semibold text-slate-700">
                Account Balance ({accountCurrency})
              </label>
              <input
                id="calc-balance"
                type="number"
                min="1"
                step="any"
                value={accountBalance}
                onChange={(e) => setAccountBalance(e.target.value)}
                className="ek-input mt-1.5 font-mono tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="calc-risk" className="block text-xs font-semibold text-slate-700">
                Risk Percentage (%)
              </label>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <input
                  id="calc-risk"
                  type="number"
                  min="0.05"
                  max="100"
                  step="0.25"
                  value={riskPercent}
                  onChange={(e) => setRiskPercent(e.target.value)}
                  className="ek-input min-w-0 flex-1 font-mono tabular-nums"
                />
                <div className="flex shrink-0 gap-1">
                  {["0.5", "1", "2"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRiskPercent(preset)}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 font-mono text-xs font-medium text-slate-700 hover:border-[#3A4392] hover:bg-[#EEF1FB] hover:text-[#3A4392] cursor-pointer"
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-entry" className="block text-xs font-semibold text-slate-700">
                Entry Price
              </label>
              <input
                id="calc-entry"
                type="number"
                step="any"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
                className="ek-input mt-1.5 font-mono tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="calc-sl" className="block text-xs font-semibold text-slate-700">
                Stop-Loss Price
              </label>
              <input
                id="calc-sl"
                type="number"
                step="any"
                value={stopLossPrice}
                onChange={(e) => setStopLossPrice(e.target.value)}
                className="ek-input mt-1.5 font-mono tabular-nums"
              />
            </div>
          </div>

          {/* Toggleable Broker Specifications */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFF] p-4">
            <button
              type="button"
              onClick={() => setShowBrokerSpecs((v) => !v)}
              className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#0F172A] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#3A4392]" />
                Broker Contract Specifications &amp; Conversion Rate
              </span>
              <span className="font-mono text-[11px] text-[#3A4392]">
                {showBrokerSpecs ? "Hide" : "Configure"}
              </span>
            </button>

            {showBrokerSpecs && (
              <div className="mt-4 space-y-3 border-t border-slate-200 pt-3.5">
                <p className="text-[11px] leading-relaxed text-slate-600">{activePreset.notes}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="calc-contract" className="block text-[11px] font-medium text-slate-700">
                      Contract Size (1.00 lot)
                    </label>
                    <input
                      id="calc-contract"
                      type="number"
                      step="any"
                      value={contractSize}
                      onChange={(e) => setContractSize(e.target.value)}
                      className="ek-input mt-1 py-2 font-mono text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-pip" className="block text-[11px] font-medium text-slate-700">
                      Pip / Price Increment
                    </label>
                    <input
                      id="calc-pip"
                      type="number"
                      step="any"
                      value={pipSize}
                      onChange={(e) => setPipSize(e.target.value)}
                      className="ek-input mt-1 py-2 font-mono text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-rate" className="block text-[11px] font-medium text-slate-700">
                      1 {activePreset.quoteCurrency} in {accountCurrency}
                    </label>
                    <input
                      id="calc-rate"
                      type="number"
                      step="any"
                      value={conversionRate}
                      onChange={(e) => setConversionRate(e.target.value)}
                      className="ek-input mt-1 py-2 font-mono text-xs tabular-nums"
                    />
                  </div>
                </div>
                {conversionInfo.requiresManualRate && (
                  <p className="flex items-start gap-1.5 text-[11px] text-[#3A4392]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{conversionInfo.explanation}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Outputs */}
        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#3A4392]/20 bg-[#F5F7FC] p-5 lg:col-span-5">
          {!output.valid ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-display text-sm font-semibold">Check Your Inputs</span>
              </div>
              <ul className="space-y-1.5 text-xs text-red-700">
                {output.errors.map((err, i) => (
                  <li key={i}>• {err}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Recommended Position Size
                </span>
                <span
                  className={
                    output.direction === "LONG"
                      ? "rounded bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800"
                      : "rounded bg-red-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700"
                  }
                >
                  {output.direction} BIAS
                </span>
              </div>

              <div>
                <p className="font-mono text-4xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  {output.roundedStandardLots.toFixed(2)}
                  <span className="ml-2 text-base font-semibold text-[#3A4392]">std lots</span>
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                  Exact: {output.standardLots.toFixed(4)} lots · {output.miniLots.toFixed(2)} mini ·{" "}
                  {output.microLots.toFixed(1)} micro · {Math.round(output.units).toLocaleString()} units
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[11px] text-slate-500">Amount at Risk</p>
                  <p className="mt-1 font-mono text-base font-bold text-[#3A4392] tabular-nums">
                    {currencySymbol}
                    {output.riskAmount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[11px] text-slate-500">Stop-Loss Distance</p>
                  <p className="mt-1 font-mono text-base font-bold text-[#0F172A] tabular-nums">
                    {output.stopLossPips.toFixed(1)} pips
                  </p>
                  <p className="font-mono text-[10px] text-slate-400 tabular-nums">
                    Δ {output.stopLossPriceDistance.toFixed(activePreset.priceDecimals)}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[11px] text-slate-500">Est. Loss (Floored Lot)</p>
                  <p className="mt-1 font-mono text-sm font-bold text-[#0F172A] tabular-nums">
                    {currencySymbol}
                    {output.estimatedLossAtRoundedLot.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[11px] text-slate-500">Pip Value (1.00 Lot)</p>
                  <p className="mt-1 font-mono text-sm font-bold text-[#0F172A] tabular-nums">
                    {currencySymbol}
                    {output.pipValuePerStandardLot.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 4,
                    })}
                  </p>
                </div>
              </div>

              {!compact && (
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4392]">
                    Step-by-Step Formula Breakdown
                  </p>
                  <ol className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-slate-600">
                    {output.steps.map((step, i) => (
                      <li key={i} className="font-mono">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          <div className="mt-5 space-y-3 border-t border-slate-200 pt-4">
            <p className="text-[11px] leading-relaxed text-slate-500">
              <strong className="text-slate-700">Execution Notice:</strong> Actual losses can differ due to spreads,
              commissions, swaps, and slippage. Always verify your broker&apos;s contract size before trading.
            </p>
            {compact && (
              <Link
                href="/tools/position-size-calculator"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:text-[#2B3375]"
              >
                Open Full Calculator &amp; Formula Breakdown
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
