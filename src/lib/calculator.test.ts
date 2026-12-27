import { describe, it, expect } from "vitest";
import { calculatePositionSize, getSuggestedConversionRate } from "./calculator";

describe("EKnowFX Position Size Calculator", () => {
  it("calculates standard EURUSD position size accurately on a USD account", () => {
    const res = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 10000,
      riskPercent: 1,
      instrument: "EURUSD",
      quoteCurrency: "USD",
      entryPrice: 1.085,
      stopLossPrice: 1.08, // 50 pips
      contractSize: 100000,
      pipSize: 0.0001,
      quoteToAccountRate: 1,
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    expect(res.direction).toBe("LONG");
    expect(res.riskAmount).toBeCloseTo(100, 6);
    expect(res.stopLossPips).toBeCloseTo(50, 4);
    expect(res.pipValuePerStandardLot).toBeCloseTo(10, 4);
    expect(res.standardLots).toBeCloseTo(0.2, 4);
    expect(res.roundedStandardLots).toBe(0.2);
    expect(res.units).toBeCloseTo(20000, 2);
    expect(res.estimatedLossAtStopLoss).toBeCloseTo(100, 4);
  });

  it("calculates XAUUSD (Gold) short position size accurately with 100 oz contract", () => {
    const res = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 5000,
      riskPercent: 2, // $100 risk
      instrument: "XAUUSD",
      quoteCurrency: "USD",
      entryPrice: 2650.0,
      stopLossPrice: 2660.0, // $10 move = 100 pips (at 0.1)
      contractSize: 100,
      pipSize: 0.1,
      quoteToAccountRate: 1,
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    expect(res.direction).toBe("SHORT");
    expect(res.riskAmount).toBeCloseTo(100, 4);
    expect(res.stopLossPriceDistance).toBeCloseTo(10, 4);
    expect(res.stopLossPips).toBeCloseTo(100, 4);
    // 100 oz * $10 move = $1,000 per standard lot -> 0.10 lot for $100 risk
    expect(res.standardLots).toBeCloseTo(0.1, 4);
    expect(res.roundedStandardLots).toBe(0.1);
  });

  it("handles broker-specific custom Gold contract sizes (e.g., 10 oz mini contract)", () => {
    const res = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 5000,
      riskPercent: 2, // $100 risk
      instrument: "XAUUSD",
      quoteCurrency: "USD",
      entryPrice: 2650.0,
      stopLossPrice: 2640.0, // $10 move
      contractSize: 10, // mini gold contract
      pipSize: 0.1,
      quoteToAccountRate: 1,
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    // 10 oz * $10 = $100 per lot -> 1.00 lot
    expect(res.standardLots).toBeCloseTo(1.0, 4);
  });

  it("calculates USDJPY accurately using JPY-to-USD conversion rate", () => {
    const entry = 150.0;
    const stopLoss = 149.5; // 50 pips (0.50 JPY)
    const rate = 1 / entry;

    const res = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 10000,
      riskPercent: 1.5, // $150 risk
      instrument: "USDJPY",
      quoteCurrency: "JPY",
      entryPrice: entry,
      stopLossPrice: stopLoss,
      contractSize: 100000,
      pipSize: 0.01,
      quoteToAccountRate: rate,
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    expect(res.stopLossPips).toBeCloseTo(50, 4);
    // Loss per standard lot = 0.50 * 100,000 / 150 = $333.3333
    expect(res.lossPerStandardLot).toBeCloseTo(333.3333, 3);
    // $150 / $333.3333 = 0.45 standard lots
    expect(res.standardLots).toBeCloseTo(0.45, 4);
    expect(res.roundedStandardLots).toBe(0.45);
  });

  it("calculates EURUSD on an NGN-denominated account accurately", () => {
    const res = calculatePositionSize({
      accountCurrency: "NGN",
      accountBalance: 1600000, // ₦1,600,000 (~$1,000 at 1600 NGN/USD)
      riskPercent: 1, // ₦16,000 (~$10)
      instrument: "EURUSD",
      quoteCurrency: "USD",
      entryPrice: 1.1,
      stopLossPrice: 1.098, // 20 pips
      contractSize: 100000,
      pipSize: 0.0001,
      quoteToAccountRate: 1600, // 1 USD = 1600 NGN
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    // 20 pips * $10/pip * 1600 NGN/USD = ₦320,000 per lot -> ₦16,000 / ₦320,000 = 0.05 lots
    expect(res.standardLots).toBeCloseTo(0.05, 4);
    expect(res.estimatedLossAtStopLoss).toBeCloseTo(16000, 2);
  });

  it("floors roundedStandardLots conservatively so risk does not exceed target", () => {
    const res = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 1000,
      riskPercent: 1, // $10 risk
      instrument: "EURUSD",
      quoteCurrency: "USD",
      entryPrice: 1.1,
      stopLossPrice: 1.097, // 30 pips -> $300/lot -> exact 0.03333... lots
      contractSize: 100000,
      pipSize: 0.0001,
      quoteToAccountRate: 1,
    });

    expect(res.valid).toBe(true);
    if (!res.valid) return;
    expect(res.standardLots).toBeCloseTo(0.03333, 4);
    expect(res.roundedStandardLots).toBe(0.03);
    expect(res.estimatedLossAtRoundedLot).toBeLessThanOrEqual(res.riskAmount);
  });

  it("prevents division by zero when entry equals stop loss and rejects invalid inputs", () => {
    const equalPrice = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: 5000,
      riskPercent: 1,
      instrument: "EURUSD",
      quoteCurrency: "USD",
      entryPrice: 1.085,
      stopLossPrice: 1.085,
      contractSize: 100000,
      pipSize: 0.0001,
      quoteToAccountRate: 1,
    });
    expect(equalPrice.valid).toBe(false);

    const invalidNumbers = calculatePositionSize({
      accountCurrency: "USD",
      accountBalance: -100,
      riskPercent: 0,
      instrument: "EURUSD",
      quoteCurrency: "USD",
      entryPrice: 0,
      stopLossPrice: 1.08,
      contractSize: 0,
      pipSize: 0,
      quoteToAccountRate: -1,
    });
    expect(invalidNumbers.valid).toBe(false);
    if (!invalidNumbers.valid) {
      expect(invalidNumbers.errors.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("suggests conversion rate 1.0 when quote matches account currency", () => {
    const suggestion = getSuggestedConversionRate("USD", "USD", 1.085);
    expect(suggestion.rate).toBe(1);
    expect(suggestion.requiresManualRate).toBe(false);
  });
});
