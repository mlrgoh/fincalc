import Link from "next/link";
import {
  ArrowRight,
  Check,
  Landmark,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const mortgageFeatures = [
  "Work out your monthly repayment from loan amount, rate and term",
  "See the total interest and total cost over the life of the loan",
  "Compare different terms and rates side by side",
  "Test extra repayments and see how much interest you save",
];

const compoundFeatures = [
  "Project the future value of your savings and investments",
  "Include regular contributions and choose a compounding frequency",
  "Watch your balance grow year by year",
  "Adjust rates, horizons and deposits to reach your goal",
];

const highlights = [
  {
    icon: Zap,
    title: "Instant results",
    description:
      "Every figure updates live as you type — no waiting, no page reloads.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    description:
      "Calculations run entirely in your browser. Your numbers never leave your device.",
  },
  {
    icon: Wallet,
    title: "Free & unlimited",
    description:
      "Use every calculator as often as you like. No account, no paywall.",
  },
];

export default function Home() {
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
              render={<a href="#features" />}
              nativeButton={false}
            >
              Features
            </Button>
            <Button
              size="sm"
              render={<Link href="/mortgage-repayments-calculator" />}
              nativeButton={false}
            >
              Mortgage calculator
              <ArrowRight data-icon="inline-end" />
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
          <Badge variant="secondary">
            <Sparkles data-icon="inline-start" />
            Free online financial tools
          </Badge>
          <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Plan your mortgage.{" "}
            <span className="text-muted-foreground">Grow your savings.</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
            FinCalc is a suite of fast, free financial calculators. Estimate
            your home loan repayments to the cent, or project how compound
            interest turns regular contributions into long-term wealth.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              render={<Link href="/mortgage-repayments-calculator" />}
              nativeButton={false}
            >
              <Landmark data-icon="inline-start" />
              Mortgage repayments
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/compound-interest-calculator" />}
              nativeButton={false}
            >
              <TrendingUp data-icon="inline-start" />
              Compound interest
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            No sign-up. No cost. Instant results.
          </p>
        </section>

        <section
          id="features"
          className="border-t bg-muted/40 py-20 scroll-mt-14"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance">
                Two calculators, zero guesswork
              </h2>
              <p className="max-w-xl text-muted-foreground text-pretty">
                Everything you need to compare home loans and grow investments —
                no spreadsheets required.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Landmark className="size-5" />
                  </div>
                  <CardTitle>Mortgage repayments calculator</CardTitle>
                  <CardDescription>
                    Know exactly what a home loan will cost you before you sign
                    anything.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {mortgageFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    render={<Link href="/mortgage-repayments-calculator" />}
                    nativeButton={false}
                    className="w-full"
                  >
                    Calculate my repayment
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <PiggyBank className="size-5" />
                  </div>
                  <CardTitle>Compound interest calculator</CardTitle>
                  <CardDescription>
                    See how small, regular deposits snowball into serious
                    long-term wealth.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {compoundFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    render={<Link href="/compound-interest-calculator" />}
                    nativeButton={false}
                    className="w-full"
                  >
                    Project my savings
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
            {highlights.map((highlight) => (
              <Card key={highlight.title} size="sm">
                <CardHeader>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <highlight.icon className="size-4.5" />
                  </div>
                  <CardTitle>{highlight.title}</CardTitle>
                  <CardDescription>{highlight.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <Card className="items-center py-10 text-center">
              <CardHeader className="items-center">
                <CardTitle className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                  Ready to run the numbers?
                </CardTitle>
                <CardDescription className="max-w-md text-pretty">
                  Jump into a calculator and get a clear answer in seconds.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <Button
                  size="lg"
                  render={<Link href="/mortgage-repayments-calculator" />}
                  nativeButton={false}
                >
                  <Landmark data-icon="inline-start" />
                  Mortgage repayments
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/compound-interest-calculator" />}
                  nativeButton={false}
                >
                  <TrendingUp data-icon="inline-start" />
                  Compound interest
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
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
