
"use client";

import { FormEvent, useMemo, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

type Customer = {
  id: number;
  customerId: string;
  name: string;
  mobile: string;
};

type Card = {
  cardName: string;
  cardType: string;
  cardNetwork: string;
  maskedNumber: string;
  creditLimit: number;
  outstandingAmount: number;
  availableLimit: number;
};

type Spending = {
  cardName: string;
  maskedNumber: string;
  quarter: string;
  year: number;
  totalSpend: number;
};

type Benefit = {
  cardName: string;
  maskedNumber: string;
  benefitName: string;
  description: string;
  spendThreshold: number | null;
  totalSpend: number | null;
  remainingSpend: number | null;
  eligible: boolean | null;
  period: string | null;
};

type Offer = {
  cardName: string;
  maskedNumber: string;
  merchantName: string;
  offerTitle: string;
  offerDescription: string;
  offerCategory: string;
  validFrom: string | null;
  validUntil: string | null;
  dataSource: string;
  verificationStatus: string;
  conditions?: {
    conditionType: string;
    conditionOperator: string;
    conditionValue: string;
    description: string;
  }[];
};

type Dashboard = {
  customer: Customer;
  cards: Card[];
  spending: Spending[];
  benefits: Benefit[];
  offers: Offer[];
};

const COLORS = ["#F58220", "#243B5A", "#FFB66D", "#8D9BAE", "#E8A14C"];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const shortMoney = (value: number) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return money(value);
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function getCardTheme(cardName: string) {
  const name = cardName.toLowerCase();

  if (name.includes("hpcl"))
    return {
      background: "linear-gradient(135deg,#12462F,#267A51,#102A24)",
      accent: "#B8E6A5",
      label: "FUEL EDITION",
    };

  if (name.includes("coral"))
    return {
      background: "linear-gradient(135deg,#9E3026,#E65A36,#70221F)",
      accent: "#FFB17D",
      label: "CORAL EDITION",
    };

  if (name.includes("rubyx"))
    return {
      background: "linear-gradient(135deg,#4B101D,#A51E39,#2C0B19)",
      accent: "#FF879B",
      label: "RUBY COLLECTION",
    };

  if (name.includes("sapphiro"))
    return {
      background: "linear-gradient(135deg,#102C62,#2468AD,#101D42)",
      accent: "#8FC8FF",
      label: "SAPPHIRE COLLECTION",
    };

  if (name.includes("emeralde"))
    return {
      background: "linear-gradient(135deg,#092F29,#147B59,#09231F)",
      accent: "#8CE2B6",
      label: "EMERALD COLLECTION",
    };

  if (name.includes("ferrari"))
    return {
      background: "linear-gradient(135deg,#6F1015,#D62828,#29090D)",
      accent: "#FFB3A5",
      label: "FERRARI EDITION",
    };

  if (name.includes("manchester united"))
    return {
      background: "linear-gradient(135deg,#4A0B14,#B51F2A,#171016)",
      accent: "#FFB3A0",
      label: "MANCHESTER UNITED",
    };

  if (name.includes("makemytrip"))
    return {
      background: "linear-gradient(135deg,#18265C,#5142A2,#171533)",
      accent: "#B9B8FF",
      label: "TRAVEL EDITION",
    };

  return {
    background: "linear-gradient(135deg,#172B4D,#405A78,#111C31)",
    accent: "#FFB66D",
    label: "ICICI BANK",
  };
}

function SectionHeading({
  eyebrow,
  title,
  right,
}: {
  eyebrow?: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[1.7px] text-[#E87516]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[17px] font-bold tracking-tight text-[#172B4D]">
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

function CardTile({ card }: { card: Card }) {
  const theme = getCardTheme(card.cardName);

  const utilization =
    card.creditLimit > 0
      ? Math.min((card.outstandingAmount / card.creditLimit) * 100, 100)
      : 0;

  return (
    <div
      className="relative min-h-[174px] overflow-hidden rounded-[15px] p-4 text-white shadow-[0_7px_18px_rgba(20,40,70,0.13)] transition duration-300 hover:-translate-y-1"
      style={{ background: theme.background }}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full border-[22px]"
        style={{ borderColor: `${theme.accent}22` }}
      />

      <div className="relative flex items-start justify-between gap-2">
        <div>
          <p className="text-[8px] font-semibold tracking-[2px] text-white/60">
            ICICI BANK
          </p>
          <p className="mt-1 text-[13px] font-bold">{card.cardName}</p>
          <p
            className="mt-1 text-[7px] font-bold tracking-[1.5px]"
            style={{ color: theme.accent }}
          >
            {theme.label}
          </p>
        </div>

        <span
          className="rounded-md border px-2 py-1 text-[9px] font-bold"
          style={{
            color: theme.accent,
            borderColor: `${theme.accent}55`,
            background: "rgba(255,255,255,.08)",
          }}
        >
          {card.cardNetwork || "CARD"}
        </span>
      </div>

      <div
        className="relative mt-4 h-5 w-7 rounded-[4px] border"
        style={{
          borderColor: `${theme.accent}99`,
          background: `${theme.accent}30`,
        }}
      />

      <p className="relative mt-2 text-[11px] tracking-[2.5px] text-white/85">
        {card.maskedNumber}
      </p>

      <div className="relative mt-3 grid grid-cols-3 gap-2 border-t border-white/15 pt-3">
        <div>
          <p className="text-[8px] text-white/55">Credit limit</p>
          <p className="mt-1 text-[11px] font-bold">
            {shortMoney(card.creditLimit)}
          </p>
        </div>

        <div>
          <p className="text-[8px] text-white/55">Outstanding</p>
          <p className="mt-1 text-[11px] font-bold">
            {shortMoney(card.outstandingAmount)}
          </p>
        </div>

        <div>
          <p className="text-[8px]" style={{ color: theme.accent }}>
            Available
          </p>
          <p
            className="mt-1 text-[11px] font-bold"
            style={{ color: theme.accent }}
          >
            {shortMoney(card.availableLimit)}
          </p>
        </div>
      </div>

      <div className="relative mt-3 flex items-center gap-2">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full"
            style={{
              width: `${utilization}%`,
              background: theme.accent,
            }}
          />
        </div>
        <span className="text-[8px] text-white/65">
          {utilization.toFixed(0)}% used
        </span>
      </div>
    </div>
  );
}

function SummaryCards({
  dashboard,
  quarter,
}: {
  dashboard: Dashboard;
  quarter: string;
}) {
  const totalLimit = dashboard.cards.reduce(
    (sum, card) => sum + card.creditLimit,
    0
  );

  const totalOutstanding = dashboard.cards.reduce(
    (sum, card) => sum + card.outstandingAmount,
    0
  );

  const totalSpend = dashboard.spending.reduce(
    (sum, item) => sum + item.totalSpend,
    0
  );

  const items = [
    {
      label: "Total cards",
      value: dashboard.cards.length.toString(),
      icon: "💳",
    },
    {
      label: "Total credit limit",
      value: shortMoney(totalLimit),
      icon: "◈",
    },
    {
      label: "Total outstanding",
      value: shortMoney(totalOutstanding),
      icon: "▤",
    },
    {
      label: `${quarter} spending`,
      value: shortMoney(totalSpend),
      icon: "↗",
    },
  ];

  return (
    <section className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-[#EEEAE4] bg-white p-3 shadow-sm sm:p-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium text-slate-500">
              {item.label}
            </p>
            <span className="text-lg text-[#F58220]">{item.icon}</span>
          </div>
          <p className="mt-2 text-[19px] font-extrabold tracking-tight text-[#172B4D]">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}

function SpendingSection({
  spending,
  quarter,
  year,
}: {
  spending: Spending[];
  quarter: string;
  year: number;
}) {
  const total = spending.reduce((sum, item) => sum + (item.totalSpend || 0), 0);
  const segments = spending
    .filter((item) => item.totalSpend > 0)
    .map((item, index) => ({
      ...item,
      color: COLORS[index % COLORS.length],
      percentage: total > 0 ? (item.totalSpend / total) * 100 : 0,
    }));
  let cursor = 0;
  const gradient = segments.length
    ? `conic-gradient(${segments.map((item) => {
        const from = cursor;
        cursor += item.percentage;
        return `${item.color} ${from}% ${cursor}%`;
      }).join(', ')})`
    : '#E9EDF2';

  return (
    <section className="rounded-xl border border-[#EEEAE4] bg-white p-4 sm:p-5">
      <SectionHeading
        eyebrow="Quarterly breakdown"
        title="Spending analytics"
        right={
          <span className="text-[10px] font-bold text-[#E87516]">
            {quarter} {year}
          </span>
        }
      />

      <div className="mb-4 rounded-xl bg-[#FFF5EA] p-4">
        <p className="text-[10px] font-semibold text-slate-500">Total quarterly spending</p>
        <p className="mt-1 text-[27px] font-extrabold text-[#172B4D]">{money(total)}</p>
        <p className="mt-1 text-[9px] text-slate-500">Across {spending.length} credit card accounts</p>
      </div>

      {segments.length > 0 ? (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className="relative h-44 w-44 shrink-0 rounded-full" style={{ background: gradient }} role="img" aria-label="Donut chart showing quarterly spending split by card">
            <div className="absolute inset-[25%] flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
              <span className="text-[9px] font-medium text-slate-400">TOTAL SPEND</span>
              <strong className="mt-1 text-[17px] text-[#172B4D]">{shortMoney(total)}</strong>
            </div>
          </div>
          <div className="w-full min-w-0 space-y-3">
            {segments.map((item) => (
              <div key={`${item.maskedNumber}-${item.cardName}`} className="flex items-center justify-between gap-3 text-[10px]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: item.color }} />
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#263B58]">{item.cardName}</p>
                    <p className="text-[9px] text-slate-400">{item.maskedNumber}</p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-bold text-[#172B4D]">{money(item.totalSpend)}</p>
                  <p className="text-[9px] text-slate-400">{item.percentage.toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="py-5 text-center text-[11px] text-slate-400">No spending data available for this period.</p>
      )}

      <p className="mt-4 border-t border-slate-100 pt-3 text-[9px] text-slate-400">
        Card-wise quarterly spending based on synthetic demo data.
      </p>
    </section>
  );
}

function BenefitsSection({ benefits }: { benefits: Benefit[] }) {
  const eligibleCount = benefits.filter((item) => item.eligible === true).length;

  return (
    <section className="rounded-2xl bg-[#FFF3E5] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#E87516]">Exclusive card privileges</p>
          <h2 className="mt-1 text-[19px] font-extrabold text-[#172B4D]">Your benefits</h2>
        </div>
        <div className="rounded-xl bg-white px-3 py-2 text-center shadow-sm">
          <p className="text-[20px] font-extrabold text-[#16865B]">{eligibleCount}</p>
          <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Unlocked</p>
        </div>
      </div>

      {benefits.length > 0 ? (
        <div className="mt-4 space-y-3">
          {benefits.map((benefit, index) => {
            const hasThreshold = typeof benefit.spendThreshold === "number" && Number.isFinite(benefit.spendThreshold) && benefit.spendThreshold > 0;
            const spend = benefit.totalSpend ?? 0;
            const threshold = hasThreshold ? benefit.spendThreshold! : 0;
            const progress = hasThreshold ? Math.min((spend / threshold) * 100, 100) : 0;
            const isEligible = benefit.eligible === true;
            const isLounge = benefit.benefitName.toLowerCase().includes("lounge");

            return (
              <div key={`${benefit.maskedNumber}-${benefit.benefitName}-${index}`} className="rounded-xl border border-[#F0DCC8] bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#172B4D]">{benefit.benefitName}</p>
                    <p className="mt-1 text-[10px] text-slate-500">{benefit.cardName} · {benefit.maskedNumber}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-bold ${isEligible ? "bg-emerald-50 text-emerald-700" : hasThreshold ? "bg-orange-50 text-[#C26B16]" : "bg-slate-100 text-slate-600"}`}>
                    {isEligible ? "✓ Unlocked" : hasThreshold ? "In progress" : "Card privilege"}
                  </span>
                </div>

                {isEligible && (
                  <div className="my-3 rounded-xl bg-[#F0FAF5] px-3 py-3 text-center">
                    <div className="text-[30px] leading-none">{isLounge ? "✈️" : "🎉"}</div>
                    <p className="mt-2 text-[14px] font-extrabold text-[#16865B]">{isLounge ? "Lounge benefit unlocked" : `${benefit.benefitName} unlocked`}</p>
                    <p className="mt-1 text-[10px] text-slate-500">Based on this demo's displayed eligibility calculation.</p>
                  </div>
                )}

                <p className="mt-3 text-[10px] leading-4 text-slate-500">{benefit.description}</p>

                {hasThreshold ? (
                  <>
                    <div className="mt-3 flex items-center justify-between gap-2 text-[10px]">
                      <span className="text-slate-500">Quarterly spend <strong>{money(spend)}</strong></span>
                      <span className="text-slate-500">Target <strong>{money(threshold)}</strong></span>
                    </div>
                    <div className="mt-2 h-[7px] overflow-hidden rounded-full bg-orange-100">
                      <div className={`h-full rounded-full ${isEligible ? "bg-emerald-500" : "bg-[#F58220]"}`} style={{ width: `${progress}%` }} />
                    </div>
                    <p className={`mt-2 text-[10px] font-medium ${isEligible ? "text-emerald-700" : "text-[#C26B16]"}`}>
                      {isEligible ? "Displayed spend threshold reached." : `Spend ${money(Math.max(threshold - spend, 0))} more to reach the displayed threshold.`}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 rounded-lg bg-[#F7F8FA] px-3 py-2 text-[10px] leading-4 text-slate-500">
                    Privilege details are subject to the applicable card variant's terms. No quarterly spend target is configured for this benefit.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 rounded-xl bg-white p-4 text-[11px] text-slate-500">No card benefits found for this customer.</p>
      )}

      <p className="mt-3 text-[9px] leading-4 text-slate-500">
        Demo eligibility simulation uses the selected quarter's synthetic spending. Actual bank eligibility may use preceding-quarter spending and applicable card terms.
      </p>
    </section>
  );
}

function OffersSection({ offers }: { offers: Offer[] }) {
  return (
    <section className="rounded-xl border border-[#EEEAE4] bg-white p-4 sm:p-5">
      <SectionHeading
        eyebrow="Personalised for your cards"
        title="Offers & rewards"
        right={
          <span className="rounded-full bg-[#FFF0DF] px-3 py-1.5 text-[10px] font-bold text-[#E87516]">
            {offers.length} Offers
          </span>
        }
      />

      {offers.length > 0 ? (
        <div className="divide-y divide-[#EEEAE4]">
          {offers.map((offer, index) => (
            <div
              key={`${offer.merchantName}-${offer.cardName}-${index}`}
              className="flex gap-3 py-3 first:pt-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0DF] text-lg text-[#E87516]">
                {offer.offerCategory?.toLowerCase().includes("travel")
                  ? "✈"
                  : offer.offerCategory?.toLowerCase().includes("fuel")
                    ? "⛽"
                    : offer.offerCategory?.toLowerCase().includes("movie")
                      ? "▣"
                      : "✦"}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[12px] font-bold text-[#172B4D]">
                    {offer.merchantName}
                  </p>

                  <span className="rounded bg-amber-50 px-2 py-1 text-[8px] font-bold text-amber-700">
                    {offer.verificationStatus || "UNVERIFIED"}
                  </span>
                </div>

                <p className="mt-1 text-[11px] font-semibold text-[#E87516]">
                  {offer.offerTitle}
                </p>

                <p className="mt-1 text-[10px] leading-4 text-slate-500">
                  {offer.offerDescription}
                </p>

                <p className="mt-1 text-[9px] text-slate-400">
                  {offer.cardName} · {offer.maskedNumber}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-4 text-[11px] text-slate-400">
          No offers mapped to this customer's cards.
        </p>
      )}

      {offers.length > 0 && (
        <p className="mt-3 border-t border-[#EEEAE4] pt-3 text-[9px] text-slate-400">
          Demo offers only. Merchant terms and availability are not verified.
        </p>
      )}
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);
  const [quarter, setQuarter] = useState("Q3");
  const year = 2026;
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  async function searchCustomers(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!query.trim()) {
      setCustomers([]);
      return;
    }

    try {
      setSearching(true);
      setError("");

      const response = await fetch(
        `${API}/api/v1/customers/search?name=${encodeURIComponent(
          query.trim()
        )}`
      );

      if (!response.ok) {
        throw new Error("Unable to search customers.");
      }

      const data: Customer[] = await response.json();
      setCustomers(data);

      if (!data.length) {
        setError("No customers found. Try another name.");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSearching(false);
    }
  }

  async function loadDashboard(customer: Customer, selectedQuarter = quarter) {
    try {
      setLoading(true);
      setError("");
      setSelectedCustomer(customer);
      setCustomers([]);

      const response = await fetch(
        `${API}/api/v1/customers/${customer.customerId}/dashboard?year=${year}&quarter=${selectedQuarter}`
      );

      if (!response.ok) {
        throw new Error("Unable to load customer dashboard.");
      }

      const data: Dashboard = await response.json();
      setDashboard(data);
    } catch (err) {
      setDashboard(null);
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function changeQuarter(value: string) {
    setQuarter(value);

    if (selectedCustomer) {
      loadDashboard(selectedCustomer, value);
    }
  }

  const eligibleCount = useMemo(
    () => (dashboard?.benefits ?? []).filter((b) => b.eligible).length,
    [dashboard]
  );

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#172B4D]">
      {/* HEADER */}
      <header className="sticky top-0 z-30 bg-[#F58220] text-white shadow-md">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xl font-black text-[#F58220]">
              i
            </div>

            <div>
              <p className="text-[15px] font-extrabold tracking-tight">
                Credit Benefits Hub
              </p>
              <p className="text-[8px] font-semibold tracking-[1.7px] text-white/80">
                CUSTOMER EXPERIENCE DEMO
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-[11px] font-semibold md:flex">
            <span className="border-b-2 border-white pb-1">Overview</span>
            <span className="text-white/75">Cards</span>
            <span className="text-white/75">Benefits & Rewards</span>
          </nav>

          <span className="rounded-full bg-white/20 px-3 py-2 text-[10px] font-semibold">
            <span className="mr-1 text-emerald-200">●</span>
            Demo
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-8 sm:py-6">
        {/* WELCOME AND SEARCH */}
        <section className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#E87516]">
              Customer dashboard
            </p>

            <h1 className="mt-1 text-[24px] font-extrabold tracking-tight text-[#172B4D] sm:text-[29px]">
              {dashboard
                ? `Hi, ${dashboard.customer.name.split(" ")[0]} 👋`
                : "Credit card overview"}
            </h1>

            <p className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
              Cards, spending, benefits and rewards — all in one place.
            </p>
          </div>

          <div className="relative w-full lg:max-w-[390px]">
            <form
              onSubmit={searchCustomers}
              className="flex h-11 items-center rounded-lg border border-[#E8E5DF] bg-white p-1 shadow-sm focus-within:border-[#F58220]"
            >
              <span className="pl-3 text-slate-400">⌕</span>

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search customer by name..."
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-[12px] outline-none"
              />

              <button
                type="submit"
                disabled={searching}
                className="h-9 rounded-md bg-[#F58220] px-4 text-[10px] font-bold text-white hover:bg-[#E66F0D] disabled:opacity-60"
              >
                {searching ? "Searching..." : "Search"}
              </button>
            </form>

            {customers.length > 0 && (
              <div className="absolute left-0 right-0 top-[48px] z-20 overflow-hidden rounded-lg border border-slate-100 bg-white shadow-xl">
                {customers.map((customer) => (
                  <button
                    key={customer.customerId}
                    onClick={() => loadDashboard(customer)}
                    className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-3 text-left hover:bg-orange-50"
                  >
                    <div>
                      <p className="text-[12px] font-bold">
                        {customer.name}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {customer.customerId} · {customer.mobile}
                      </p>
                    </div>
                    <span className="text-[#F58220]">→</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-[12px] text-red-700">
            {error}
          </div>
        )}

        {/* EMPTY STATE */}
        {!dashboard && !loading && (
          <div className="rounded-xl border border-[#EEEAE4] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
              💳
            </div>

            <h2 className="mt-4 text-lg font-bold">
              Find a customer to get started
            </h2>

            <p className="mt-2 text-[12px] text-slate-500">
              Search by name to view cards, spending, benefits and offers.
            </p>

            <p className="mt-3 text-[10px] text-slate-400">
              Try Rahul, Priya, Arjun or Sneha.
            </p>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="rounded-xl bg-white p-12 text-center text-[12px] text-slate-500">
            <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-[3px] border-orange-100 border-t-[#F58220]" />
            Loading dashboard...
          </div>
        )}

        {dashboard && !loading && (
          <>
            {/* CUSTOMER IDENTITY */}
            <section className="mb-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#F0E6DA] bg-[#FFF5EA] px-3 py-3 sm:px-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F58220] text-[11px] font-bold text-white">
                  {initials(dashboard.customer.name)}
                </div>

                <div>
                  <p className="text-[12px] font-bold sm:text-[13px]">
                    {dashboard.customer.name}
                  </p>
                  <p className="text-[9px] text-slate-500 sm:text-[10px]">
                    {dashboard.customer.customerId} ·{" "}
                    {dashboard.customer.mobile}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden text-[10px] text-slate-500 sm:inline">
                  {dashboard.cards.length} linked cards
                </span>

                <label className="flex items-center gap-2 text-[10px] text-slate-500">
                  Period
                  <select
                    value={quarter}
                    onChange={(event) => changeQuarter(event.target.value)}
                    className="rounded-md border border-orange-200 bg-white px-3 py-2 text-[10px] font-bold text-[#172B4D] outline-none"
                  >
                    <option value="Q1">Q1 {year}</option>
                    <option value="Q2">Q2 {year}</option>
                    <option value="Q3">Q3 {year}</option>
                    <option value="Q4">Q4 {year}</option>
                  </select>
                </label>
              </div>
            </section>

            {/* MOBILE LAYOUT */}
            <div className="space-y-5 md:hidden">
              <BenefitsSection benefits={dashboard.benefits} />

              <OffersSection offers={dashboard.offers} />

              <section>
                <SectionHeading
                  eyebrow="Portfolio"
                  title="Your credit cards"
                  right={
                    <span className="text-[9px] font-semibold text-slate-400">
                      SWIPE TO VIEW →
                    </span>
                  }
                />

                {dashboard.cards.length > 0 ? (
                  <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {dashboard.cards.map((card, index) => (
                      <div
                        key={`${card.maskedNumber}-${index}`}
                        className="w-[290px] max-w-[85vw] shrink-0 snap-start"
                      >
                        <CardTile card={card} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">
                    No cards found.
                  </p>
                )}
              </section>

              <SpendingSection
                spending={dashboard.spending}
                quarter={quarter}
                year={year}
              />
            </div>

            {/* DESKTOP LAYOUT */}
            <section className="hidden items-start gap-6 md:grid xl:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-6">
                <section>
                  <SectionHeading
                    eyebrow="Portfolio"
                    title="Your credit cards"
                    right={
                      <span className="text-[10px] font-semibold text-slate-400">
                        {dashboard.cards.length} ACTIVE CARDS
                      </span>
                    }
                  />

                  {dashboard.cards.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      {dashboard.cards.map((card, index) => (
                        <CardTile
                          key={`${card.maskedNumber}-${index}`}
                          card={card}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      No cards found.
                    </p>
                  )}
                </section>

                <SpendingSection
                  spending={dashboard.spending}
                  quarter={quarter}
                  year={year}
                />
              </div>

              <div className="space-y-6">
                <BenefitsSection benefits={dashboard.benefits} />
                <OffersSection offers={dashboard.offers} />
              </div>
            </section>

            <p className="mt-5 text-right text-[9px] text-slate-400">
              {eligibleCount} benefits unlocked in this demo simulation.
            </p>
          </>
        )}

        {/* FOOTER */}
        <footer className="mt-7 flex flex-col justify-between gap-2 border-t border-[#EAE5DE] py-4 text-[9px] text-slate-400 sm:flex-row">
          <span>Credit Benefits Hub · Learning & demonstration project</span>
          <span>
            Synthetic data · Not an official ICICI Bank application
          </span>
        </footer>
      </div>
    </main>
  );
}
