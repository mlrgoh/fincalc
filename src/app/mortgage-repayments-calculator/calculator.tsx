"use client";

import { useMemo, useState } from "react";
import { Landmark, TrendingDown } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const currency0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const currency2 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatDuration(months: number) {
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  if (years === 0) return `${remaining} mo`;
  if (remaining === 0) return `${years} yr`;
  return `${years} yr ${remaining} mo`;
}

type ExtrasSummary = {
  months: number;
  interestSaved: number;
  monthsSaved: number;
};

type Calculation = {
  monthlyRepayment: number;
  totalInterest: number;
  totalCost: number;
  extras: ExtrasSummary | null;
};

export function MortgageCalculator() {
  const [amountInput, setAmountInput] = useState("500000");
  const [rateInput, setRateInput] = useState("6");
  const [yearsInput, setYearsInput] = useState("30");
  const [extraInput, setExtraInput] = useState("");

  const calculation = useMemo<Calculation | null>(() => {
    const amount = Number.parseFloat(amountInput);
    const rate = Number.parseFloat(rateInput);
    const years = Number.parseFloat(yearsInput);
    const extra = Number.parseFloat(extraInput || "0");

    if (!Number.isFinite(amount) || amount <= 0) return null;
    if (!Number.isFinite(years) || years <= 0) return null;
    if (!Number.isFinite(rate) || rate < 0) return null;

    const termMonths = Math.round(years * 12);
    const monthlyRate = rate / 100 / 12;

    let monthlyRepayment: number;
    if (monthlyRate === 0) {
      monthlyRepayment = amount / termMonths;
    } else {
      const growth = Math.pow(1 + monthlyRate, termMonths);
      monthlyRepayment = (amount * monthlyRate * growth) / (growth - 1);
    }

    const totalCost = monthlyRepayment * termMonths;
    const totalInterest = totalCost - amount;

    let extras: ExtrasSummary | null = null;
    if (Number.isFinite(extra) && extra > 0) {
      const payment = monthlyRepayment + extra;
      let balance = amount;
      let paidInterest = 0;
      let elapsed = 0;
      while (balance > 0 && elapsed < termMonths * 10) {
        const interest = balance * monthlyRate;
        if (payment - interest <= 0) break;
        balance -= payment - interest;
        paidInterest += interest;
        elapsed++;
      }
      if (balance <= 0) {
        extras = {
          months: elapsed,
          interestSaved: totalInterest - paidInterest,
          monthsSaved: termMonths - elapsed,
        };
      }
    }

    return { monthlyRepayment, totalInterest, totalCost, extras };
  }, [amountInput, rateInput, yearsInput, extraInput]);

  const extraAmount = Number.parseFloat(extraInput || "0");

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Your loan</CardTitle>
            <CardDescription>
              Enter your loan details — results update instantly as you type.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="loan-amount">Loan amount</Label>
              <Input
                id="loan-amount"
                type="number"
                min={0}
                step={1000}
                placeholder="500000"
                value={amountInput}
                onChange={(event) => setAmountInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="interest-rate">Annual interest rate (%)</Label>
              <Input
                id="interest-rate"
                type="number"
                min={0}
                step={0.05}
                placeholder="6"
                value={rateInput}
                onChange={(event) => setRateInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="loan-term">Loan term (years)</Label>
              <Input
                id="loan-term"
                type="number"
                min={1}
                step={1}
                placeholder="30"
                value={yearsInput}
                onChange={(event) => setYearsInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="extra-repayment">
                Extra monthly repayment{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Input
                id="extra-repayment"
                type="number"
                min={0}
                step={50}
                placeholder="0"
                value={extraInput}
                onChange={(event) => setExtraInput(event.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-3">
          {calculation ? (
            <>
              <Card>
                <CardHeader>
                  <CardDescription>Estimated monthly repayment</CardDescription>
                  <CardTitle className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                    {currency2.format(calculation.monthlyRepayment)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Loan amount</span>
                    <span className="font-medium">
                      {currency0.format(Number.parseFloat(amountInput))}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Total interest
                    </span>
                    <span className="font-medium">
                      {currency0.format(calculation.totalInterest)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Total cost of loan
                    </span>
                    <span className="font-medium">
                      {currency0.format(calculation.totalCost)}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {calculation.extras && Number.isFinite(extraAmount) && (
                <Card>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <TrendingDown className="size-5" />
                    </div>
                    <CardTitle>With extra repayments</CardTitle>
                    <CardDescription>
                      Paying an extra {currency2.format(extraAmount)} per month
                      on top of your minimum repayment.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Debt-free in
                      </span>
                      <span className="font-medium">
                        {formatDuration(calculation.extras.months)}{" "}
                        <span className="text-muted-foreground">
                          ({formatDuration(calculation.extras.monthsSaved)}{" "}
                          sooner)
                        </span>
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Interest saved
                      </span>
                      <span className="font-medium text-primary">
                        {currency0.format(calculation.extras.interestSaved)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="flex-1 items-center justify-center py-16 text-center">
              <CardHeader className="items-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Landmark className="size-6" />
                </div>
                <CardTitle>Enter your loan details</CardTitle>
                <CardDescription className="max-w-xs text-pretty">
                  Add a loan amount, interest rate and term to see your
                  estimated repayment.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
