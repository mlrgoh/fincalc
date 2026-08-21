"use client";

import { useMemo, useState } from "react";
import { PiggyBank, TrendingUp } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const currency0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type Frequency = "monthly" | "quarterly" | "annually";

const frequencyItems: { label: string; value: Frequency }[] = [
  { label: "Monthly", value: "monthly" },
  { label: "Quarterly", value: "quarterly" },
  { label: "Annually", value: "annually" },
];

const periodsPerYear: Record<Frequency, number> = {
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

type YearRow = {
  year: number;
  contributed: number;
  interest: number;
  balance: number;
};

type Calculation = {
  futureValue: number;
  totalContributed: number;
  totalInterest: number;
  schedule: YearRow[];
};

export function CompoundInterestCalculator() {
  const [initialInput, setInitialInput] = useState("10000");
  const [contributionInput, setContributionInput] = useState("500");
  const [rateInput, setRateInput] = useState("7");
  const [yearsInput, setYearsInput] = useState("10");
  const [frequency, setFrequency] = useState<Frequency>("monthly");

  const calculation = useMemo<Calculation | null>(() => {
    const principal = Number.parseFloat(initialInput);
    const contribution = Number.parseFloat(contributionInput || "0");
    const rate = Number.parseFloat(rateInput);
    const years = Number.parseFloat(yearsInput);

    if (!Number.isFinite(principal) || principal < 0) return null;
    if (!Number.isFinite(contribution) || contribution < 0) return null;
    if (!Number.isFinite(rate) || rate < 0) return null;
    if (!Number.isFinite(years) || years <= 0 || years > 100) return null;
    if (principal + contribution <= 0) return null;

    const months = Math.round(years * 12);
    const monthlyRate =
      Math.pow(
        1 + rate / 100 / periodsPerYear[frequency],
        periodsPerYear[frequency] / 12,
      ) - 1;

    let balance = principal;
    let contributed = principal;
    const schedule: YearRow[] = [];
    for (let month = 1; month <= months; month++) {
      balance = balance * (1 + monthlyRate) + contribution;
      contributed += contribution;
      if (month % 12 === 0 || month === months) {
        schedule.push({
          year: Math.ceil(month / 12),
          contributed,
          interest: balance - contributed,
          balance,
        });
      }
    }

    return {
      futureValue: balance,
      totalContributed: contributed,
      totalInterest: balance - contributed,
      schedule,
    };
  }, [initialInput, contributionInput, rateInput, yearsInput, frequency]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Your savings</CardTitle>
            <CardDescription>
              Enter your details — results update instantly as you type.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="initial-deposit">Initial deposit</Label>
              <Input
                id="initial-deposit"
                type="number"
                min={0}
                step={500}
                placeholder="10000"
                value={initialInput}
                onChange={(event) => setInitialInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="monthly-contribution">
                Monthly contribution{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Input
                id="monthly-contribution"
                type="number"
                min={0}
                step={50}
                placeholder="0"
                value={contributionInput}
                onChange={(event) => setContributionInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="interest-rate">Annual interest rate (%)</Label>
              <Input
                id="interest-rate"
                type="number"
                min={0}
                step={0.05}
                placeholder="7"
                value={rateInput}
                onChange={(event) => setRateInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="time-horizon">Time horizon (years)</Label>
              <Input
                id="time-horizon"
                type="number"
                min={1}
                max={100}
                step={1}
                placeholder="10"
                value={yearsInput}
                onChange={(event) => setYearsInput(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="compounding-frequency">
                Compounding frequency
              </Label>
              <Select
                items={frequencyItems}
                value={frequency}
                onValueChange={(value) => {
                  if (value !== null) setFrequency(value);
                }}
              >
                <SelectTrigger id="compounding-frequency" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {frequencyItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-3">
          {calculation ? (
            <>
              <Card>
                <CardHeader>
                  <CardDescription>Projected future value</CardDescription>
                  <CardTitle className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                    {currency0.format(calculation.futureValue)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Initial deposit
                    </span>
                    <span className="font-medium">
                      {currency0.format(Number.parseFloat(initialInput))}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Total contributed
                    </span>
                    <span className="font-medium">
                      {currency0.format(calculation.totalContributed)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Interest earned
                    </span>
                    <span className="font-medium text-primary">
                      {currency0.format(calculation.totalInterest)}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <TrendingUp className="size-5" />
                  </div>
                  <CardTitle>Year-by-year growth</CardTitle>
                  <CardDescription>
                    Your projected balance at the end of each year.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Year</TableHead>
                        <TableHead className="text-right">
                          Total contributed
                        </TableHead>
                        <TableHead className="text-right">
                          Interest earned
                        </TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {calculation.schedule.map((row) => (
                        <TableRow key={row.year}>
                          <TableCell>{row.year}</TableCell>
                          <TableCell className="text-right">
                            {currency0.format(row.contributed)}
                          </TableCell>
                          <TableCell className="text-right">
                            {currency0.format(row.interest)}
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {currency0.format(row.balance)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="flex-1 items-center justify-center py-16 text-center">
              <CardHeader className="items-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <PiggyBank className="size-6" />
                </div>
                <CardTitle>Enter your savings details</CardTitle>
                <CardDescription className="max-w-xs text-pretty">
                  Add an initial deposit or regular contribution, an interest
                  rate and a time horizon to project your balance.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
