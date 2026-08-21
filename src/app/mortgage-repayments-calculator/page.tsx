import type { Metadata } from "next";
import Link from "next/link";
import { Landmark, Sparkles, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { MortgageCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Mortgage Repayments Calculator — FinCalc",
  description:
    "Work out your monthly mortgage repayment, total interest and total loan cost. Test extra repayments and see how much interest you save — free, instant and private.",
};

export default function MortgageRepaymentsCalculatorPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span className="font-heading text-base font-semibold tracking-tight">
              FinCalc
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Button
              variant="ghost"
              render={<Link href="/" />}
              nativeButton={false}
            >
              Home
            </Button>
            <Button
              variant="outline"
              render={<Link href="/compound-interest-calculator" />}
              nativeButton={false}
            >
              Compound interest
              <TrendingUp data-icon="inline-end" />
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6">
          <Badge variant="secondary">
            <Landmark data-icon="inline-start" />
            Free online tool
          </Badge>
          <h1 className="max-w-3xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Mortgage repayments calculator
          </h1>
          <p className="max-w-2xl text-muted-foreground text-pretty">
            Enter your loan amount, interest rate and term to see your monthly
            repayment, the total interest you&apos;ll pay and what extra
            repayments could save you.
          </p>
        </section>

        <MortgageCalculator />
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="size-3.5" />
              </span>
              <span className="font-heading text-sm font-semibold tracking-tight">
                FinCalc
              </span>
            </div>
            <nav className="flex items-center gap-5 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <Link
                href="/mortgage-repayments-calculator"
                className="hover:text-foreground"
              >
                Mortgage
              </Link>
              <Link
                href="/compound-interest-calculator"
                className="hover:text-foreground"
              >
                Compound interest
              </Link>
            </nav>
          </div>
          <Separator />
          <p className="text-xs text-muted-foreground">
            © 2026 FinCalc. Results are estimates for guidance only — not
            financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
