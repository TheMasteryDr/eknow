export type AccountCurrency = "USD" | "NGN" | "GBP" | "EUR";

export interface InstrumentPreset {
  symbol: string;
  label: string;
  category: "Major FX" | "Cross FX" | "Metals";
  quoteCurrency: string;
  defaultContractSize: number;
  defaultPipSize: number;
  defaultEntry: number;
  defaultStopLoss: number;
  priceDecimals: number;
  notes: string;
}

export const INSTRUMENT_PRESETS: InstrumentPreset[] = [
  {
    symbol: "EURUSD",
    label: "EUR / USD",
    category: "Major FX",
    quoteCurrency: "USD",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 1.085,
    defaultStopLoss: 1.082,
    priceDecimals: 5,
    notes: "Standard FX contract: 100,000 EUR per 1.00 lot; 1 pip = 0.0001 ($10/pip per standard lot for USD accounts).",
  },
  {
    symbol: "GBPUSD",
    label: "GBP / USD",
    category: "Major FX",
    quoteCurrency: "USD",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 1.268,
    defaultStopLoss: 1.264,
    priceDecimals: 5,
    notes: "Standard FX contract: 100,000 GBP per 1.00 lot; 1 pip = 0.0001.",
  },
  {
    symbol: "XAUUSD",
    label: "XAU / USD (Gold)",
    category: "Metals",
    quoteCurrency: "USD",
    defaultContractSize: 100,
    defaultPipSize: 0.1,
    defaultEntry: 2650.0,
    defaultStopLoss: 2642.0,
    priceDecimals: 2,
    notes: "Typical spot gold CFD contract: 100 troy oz per 1.00 lot; pip increment varies by broker (commonly 0.10 or 0.01). Always verify your broker's contract specification.",
  },
  {
    symbol: "USDJPY",
    label: "USD / JPY",
    category: "Major FX",
    quoteCurrency: "JPY",
    defaultContractSize: 100000,
    defaultPipSize: 0.01,
    defaultEntry: 152.4,
    defaultStopLoss: 151.9,
    priceDecimals: 3,
    notes: "JPY-quoted pair: 1 pip = 0.01. Quote currency (JPY) must be converted to your account currency using the quote-to-account conversion rate.",
  },
  {
    symbol: "GBPJPY",
    label: "GBP / JPY",
    category: "Cross FX",
    quoteCurrency: "JPY",
    defaultContractSize: 100000,
    defaultPipSize: 0.01,
    defaultEntry: 193.2,
    defaultStopLoss: 192.6,
    priceDecimals: 3,
    notes: "High-volatility JPY cross: 1 pip = 0.01. Confirm USD/JPY or JPY-to-account conversion rate.",
  },
  {
    symbol: "USDCAD",
    label: "USD / CAD",
    category: "Major FX",
    quoteCurrency: "CAD",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 1.385,
    defaultStopLoss: 1.381,
    priceDecimals: 5,
    notes: "CAD-quoted pair: enter the CAD-to-account currency rate (e.g., 1 / USDCAD for USD accounts).",
  },
  {
    symbol: "USDCHF",
    label: "USD / CHF",
    category: "Major FX",
    quoteCurrency: "CHF",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 0.882,
    defaultStopLoss: 0.879,
    priceDecimals: 5,
    notes: "CHF-quoted pair: enter the CHF-to-account currency rate (e.g., 1 / USDCHF for USD accounts).",
  },
  {
    symbol: "AUDUSD",
    label: "AUD / USD",
    category: "Major FX",
    quoteCurrency: "USD",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 0.662,
    defaultStopLoss: 0.659,
    priceDecimals: 5,
    notes: "Standard FX contract: 100,000 AUD per 1.00 lot; 1 pip = 0.0001.",
  },
  {
    symbol: "EURGBP",
    label: "EUR / GBP",
    category: "Cross FX",
    quoteCurrency: "GBP",
    defaultContractSize: 100000,
    defaultPipSize: 0.0001,
    defaultEntry: 0.855,
    defaultStopLoss: 0.852,
    priceDecimals: 5,
    notes: "GBP-quoted cross: enter GBP-to-account rate (e.g., GBPUSD rate for a USD account, or 1.0 for a GBP account).",
  },
];

export const ACCOUNT_CURRENCIES: { code: AccountCurrency; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "NGN", symbol: "₦", label: "NGN (₦)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
];

export interface PositionSizeInput {
  accountCurrency: AccountCurrency;
  accountBalance: number;
  riskPercent: number;
  instrument: string;
  quoteCurrency: string;
  entryPrice: number;
  stopLossPrice: number;
  contractSize: number;
  pipSize: number;
  /**
   * Value of 1 unit of quoteCurrency expressed in accountCurrency.
   * Examples:
   * - EURUSD (quote USD) on USD account => 1.0
   * - USDJPY (quote JPY) at 152.40 on USD account => 1 / 152.40 = 0.00656168
   * - EURUSD (quote USD) on NGN account at 1600 NGN/USD => 1600
   */
  quoteToAccountRate: number;
}

export interface PositionSizeResult {
  valid: true;
  direction: "LONG" | "SHORT";
  accountCurrency: AccountCurrency;
  riskAmount: number;
  stopLossPriceDistance: number;
  stopLossPips: number;
  pipValuePerStandardLot: number;
  lossPerStandardLot: number;
  standardLots: number;
  miniLots: number;
  microLots: number;
  units: number;
  estimatedLossAtStopLoss: number;
  roundedStandardLots: number;
  estimatedLossAtRoundedLot: number;
  steps: string[];
}

export interface PositionSizeError {
  valid: false;
  errors: string[];
}

export type PositionSizeOutput = PositionSizeResult | PositionSizeError;

export function getSuggestedConversionRate(
  quoteCurrency: string,
  accountCurrency: AccountCurrency,
  entryPrice: number
): { rate: number; explanation: string; requiresManualRate: boolean } {
  if (quoteCurrency === accountCurrency) {
    return {
      rate: 1,
      explanation: `Quote currency (${quoteCurrency}) matches your account currency (${accountCurrency}), so the conversion factor is 1.00.`,
      requiresManualRate: false,
    };
  }

  // Direct inverse when accountCurrency is the base currency of the pair (e.g., USDJPY on USD account)
  if (accountCurrency === "USD" && quoteCurrency === "JPY" && entryPrice > 0) {
    return {
      rate: Number((1 / entryPrice).toFixed(6)),
      explanation: `For JPY-quoted pairs on a USD account, 1 JPY ≈ ${(1 / entryPrice).toFixed(6)} USD (using 1 ÷ USDJPY). Verify against live USDJPY if trading a JPY cross like GBPJPY.`,
      requiresManualRate: true,
    };
  }

  if (accountCurrency === "USD" && (quoteCurrency === "CAD" || quoteCurrency === "CHF") && entryPrice > 0) {
    return {
      rate: Number((1 / entryPrice).toFixed(6)),
      explanation: `Approximate ${quoteCurrency}-to-USD conversion using 1 ÷ entry price. Adjust to current live rate if trading a cross.`,
      requiresManualRate: true,
    };
  }

  // Reference illustrative defaults when accountCurrency differs from quoteCurrency
  const illustrativeToUsd: Record<string, number> = {
    USD: 1,
    GBP: 1.27,
    EUR: 1.085,
    JPY: 0.00656,
    CAD: 0.722,
    CHF: 1.134,
  };
  const illustrativeUsdToAccount: Record<AccountCurrency, number> = {
    USD: 1,
    NGN: 1600,
    GBP: 0.79,
    EUR: 0.92,
  };

  const qToUsd = illustrativeToUsd[quoteCurrency] ?? 1;
  const usdToAcc = illustrativeUsdToAccount[accountCurrency] ?? 1;
  const estimated = Number((qToUsd * usdToAcc).toFixed(6));

  return {
    rate: estimated,
    explanation: `Enter the live exchange rate for 1 ${quoteCurrency} in ${accountCurrency} (pre-filled with an illustrative reference of ${estimated}).`,
    requiresManualRate: true,
  };
}

export function calculatePositionSize(input: PositionSizeInput): PositionSizeOutput {
  const errors: string[] = [];

  if (!Number.isFinite(input.accountBalance) || input.accountBalance <= 0) {
    errors.push("Account balance must be greater than zero.");
  }
  if (!Number.isFinite(input.riskPercent) || input.riskPercent <= 0 || input.riskPercent > 100) {
    errors.push("Risk percentage must be greater than 0% and at most 100%.");
  }
  if (!Number.isFinite(input.entryPrice) || input.entryPrice <= 0) {
    errors.push("Entry price must be greater than zero.");
  }
  if (!Number.isFinite(input.stopLossPrice) || input.stopLossPrice <= 0) {
    errors.push("Stop-loss price must be greater than zero.");
  }
  if (
    Number.isFinite(input.entryPrice) &&
    Number.isFinite(input.stopLossPrice) &&
    Math.abs(input.entryPrice - input.stopLossPrice) === 0
  ) {
    errors.push("Stop-loss price cannot equal the entry price (stop distance would be zero).");
  }
  if (!Number.isFinite(input.contractSize) || input.contractSize <= 0) {
    errors.push("Contract size must be greater than zero.");
  }
  if (!Number.isFinite(input.pipSize) || input.pipSize <= 0) {
    errors.push("Pip / price increment must be greater than zero.");
  }
  if (!Number.isFinite(input.quoteToAccountRate) || input.quoteToAccountRate <= 0) {
    errors.push("Quote-to-account currency conversion rate must be greater than zero.");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const direction: "LONG" | "SHORT" = input.entryPrice > input.stopLossPrice ? "LONG" : "SHORT";
  const riskAmount = input.accountBalance * (input.riskPercent / 100);
  const stopLossPriceDistance = Math.abs(input.entryPrice - input.stopLossPrice);
  const stopLossPips = stopLossPriceDistance / input.pipSize;

  // Value of 1 pip for 1.00 standard lot in account currency:
  // contractSize * pipSize (in quote currency) * quoteToAccountRate
  const pipValuePerStandardLot = input.contractSize * input.pipSize * input.quoteToAccountRate;

  // Total loss for 1.00 standard lot at the stop-loss distance:
  const lossPerStandardLot = stopLossPriceDistance * input.contractSize * input.quoteToAccountRate;

  if (lossPerStandardLot <= 0 || !Number.isFinite(lossPerStandardLot)) {
    return {
      valid: false,
      errors: ["Calculated risk per lot is invalid. Please check your price and contract inputs."],
    };
  }

  const standardLots = riskAmount / lossPerStandardLot;
  const miniLots = standardLots * 10;
  const microLots = standardLots * 100;
  const units = standardLots * input.contractSize;

  // Conservative broker execution rounding (floor to nearest 0.01 lot so estimated loss does not exceed target risk,
  // with tiny IEEE-754 epsilon tolerance so exact values like 0.45 don't drift to 0.44999999999999996)
  const roundedStandardLots = Math.floor(standardLots * 100 + 1e-9) / 100;
  const estimatedLossAtStopLoss = standardLots * lossPerStandardLot;
  const estimatedLossAtRoundedLot = roundedStandardLots * lossPerStandardLot;

  const currencySymbol =
    ACCOUNT_CURRENCIES.find((c) => c.code === input.accountCurrency)?.symbol ?? input.accountCurrency;

  const steps = [
    `1. Capital at Risk = ${currencySymbol}${input.accountBalance.toLocaleString("en-US", { maximumFractionDigits: 2 })} × ${input.riskPercent}% = ${currencySymbol}${riskAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
    `2. Stop-Loss Distance = |${input.entryPrice} − ${input.stopLossPrice}| = ${stopLossPriceDistance.toFixed(5)} (${stopLossPips.toFixed(1)} pips at ${input.pipSize} increment) → ${direction} bias.`,
    `3. Pip Value (1.00 lot) = ${input.contractSize.toLocaleString("en-US")} units × ${input.pipSize} × ${input.quoteToAccountRate} (${input.quoteCurrency}→${input.accountCurrency}) = ${currencySymbol}${pipValuePerStandardLot.toFixed(4)} per pip.`,
    `4. Risk per 1.00 Standard Lot = ${stopLossPips.toFixed(1)} pips × ${currencySymbol}${pipValuePerStandardLot.toFixed(4)} = ${currencySymbol}${lossPerStandardLot.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
    `5. Exact Position Size = ${currencySymbol}${riskAmount.toFixed(2)} ÷ ${currencySymbol}${lossPerStandardLot.toFixed(2)} = ${standardLots.toFixed(4)} standard lots (${units.toLocaleString("en-US", { maximumFractionDigits: 0 })} units). Floored to standard 0.01 broker step: ${roundedStandardLots.toFixed(2)} lots.`,
  ];

  return {
    valid: true,
    direction,
    accountCurrency: input.accountCurrency,
    riskAmount,
    stopLossPriceDistance,
    stopLossPips,
    pipValuePerStandardLot,
    lossPerStandardLot,
    standardLots,
    miniLots,
    microLots,
    units,
    estimatedLossAtStopLoss,
    roundedStandardLots,
    estimatedLossAtRoundedLot,
    steps,
  };
}
