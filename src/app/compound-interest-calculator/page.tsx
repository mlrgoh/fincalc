import type { Metadata } from "next";
import Link from "next/link";
import { Landmark, PiggyBank, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { CompoundInterestCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Compound Interest Calculator — FinCalc",
  description:
    "Project the future value of your savings and investments. Add regular monthly contributions, choose a compounding frequency and watch your balance grow year by year — free, instant and private.",
};

export default function CompoundInterestCalculatorPage() {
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
              render={<Link href="/mortgage-repayments-calculator" />}
              nativeButton={false}
            >
              Mortgage calculator
              <Landmark data-icon="inline-end" />
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6">
          <Badge variant="secondary">
            <PiggyBank data-icon="inline-start" />
            Free online tool
          </Badge>
          <h1 className="max-w-3xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Compound interest calculator
          </h1>
          <p className="max-w-2xl text-muted-foreground text-pretty">
            Enter an initial deposit, regular contributions and an interest rate
            to see how compound interest grows your money — and exactly what
            your balance could be worth year by year.
          </p>
        </section>

        <CompoundInterestCalculator />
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
