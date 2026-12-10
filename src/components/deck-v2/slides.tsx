import { ReactNode } from "react";
import { DEFAULT_VALUES, DISCOVERY_ACCOUNTING } from "@/utils/constants";
import { v2, DeckTone } from "./tokens";
import {
  CarrierTimelineRoute,
  GapFlowDiagram,
  HoursStackBar,
  IntegrationLine,
  ShiftPayrollRoute,
} from "./graphics";
import { V2Reports } from "./V2Reports";

const d = DEFAULT_VALUES;
const acct = DISCOVERY_ACCOUNTING;
const strokeDark = v2.lineOnDark;
const formatTTD = (value: number) =>
  `TT$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const formatTTDCompact = (value: number) => `TT$${Math.round(value / 1000)}k`;
const formatHourlyTTD = (value: number) =>
  `TT$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export interface DeckV2Slide {
  id: string;
  nav: string;
  tone: DeckTone;
  content: ReactNode;
}

const Kicker = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <p
    className="text-[13px] uppercase tracking-[0.32em] font-semibold mb-5"
    style={{ color: dark ? v2.coral : v2.coral }}
  >
    {children}
  </p>
);

const H = ({
  children,
  dark,
  size = "lg",
}: {
  children: ReactNode;
  dark?: boolean;
  size?: "lg" | "xl" | "hero";
}) => {
  const sizes = { hero: "text-[88px]", xl: "text-[72px]", lg: "text-[56px]" };
  return (
    <h2
      className={`v2-serif font-light leading-[1.05] mb-6 ${sizes[size]}`}
      style={{ color: dark ? "#fff" : v2.ink }}
    >
      {children}
    </h2>
  );
};

const pad = "flex flex-col justify-center h-full px-[100px] py-[72px]";

export const deckV2Slides: DeckV2Slide[] = [
  {
    id: "cover",
    nav: "Cover",
    tone: "midnight",
    content: (
      <div className={pad} style={{ background: v2.midnight, color: "#fff" }}>
        <Kicker>Business case · v2</Kicker>
        <H dark size="hero">
          Caribbean Airlines
        </H>
        <p className="v2-serif text-[40px] font-light opacity-90 max-w-[1000px] leading-snug">
          From the shift to the payroll input — without rebuilding the middle by hand.
        </p>
        <div className="mt-14">
          <ShiftPayrollRoute dark />
        </div>
        <div className="mt-16 flex items-end justify-between max-w-[1100px]">
          <div>
            <p className="text-[22px]">{d.vendedor}</p>
            <p className="text-[14px] opacity-60 mt-1">{d.cargoVendedor}</p>
          </div>
          <div
            className="px-8 py-5 text-right border"
            style={{ borderColor: strokeDark, background: "rgba(255,255,255,0.04)" }}
          >
            <p className="v2-serif text-[28px]">10 December 2026</p>
            <p className="text-[14px] tracking-[0.2em] uppercase opacity-70 mt-1">12:00 Trinidad</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "carrier",
    nav: "The carrier",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>The carrier</Kicker>
        <H>More than one system of record</H>
        <CarrierTimelineRoute />
        <div className="grid grid-cols-4 gap-0 mt-12 border-t border-b" style={{ borderColor: v2.line }}>
          {[
            { v: "Piarco", l: "Home hub, with Kingston" },
            { v: "5", l: "Jurisdictions in HR scope" },
            { v: "12", l: "Payroll cycles, general staff" },
            { v: "13", l: "Payroll cycles, cabin crew" },
          ].map((s, i) => (
            <div
              key={s.l}
              className="py-8 px-6"
              style={{ borderRight: i < 3 ? `1px solid ${v2.line}` : undefined }}
            >
              <p className="v2-serif text-[42px] leading-none">{s.v}</p>
              <p className="text-[15px] mt-3" style={{ color: v2.inkMuted }}>
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "gap",
    nav: "The gap",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>The gap</Kicker>
        <H>The pay run is fine. Preparing it is not.</H>
        <p className="text-[22px] max-w-[900px] leading-relaxed mb-10" style={{ color: v2.inkMuted }}>
          Operations already produces the facts. Payroll still receives a file someone rebuilt line by line.
        </p>
        <GapFlowDiagram />
        <p className="mt-10 text-[18px] max-w-[820px]" style={{ color: v2.inkMuted }}>
          <span style={{ color: v2.coral }}>Red links</span> are the double-check.{" "}
          <span style={{ color: v2.teal }}>ADP</span> still executes tax and payment.
        </p>
      </div>
    ),
  },
  {
    id: "systems",
    nav: "What stays",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>Diagnosis</Kicker>
        <H>Each tool has a job. None closes the loop.</H>
        <div className="grid grid-cols-3 gap-8 mt-4">
          {[
            {
              name: "ADP",
              role: "Records & payroll",
              body: "US, Trinidad, Jamaica. Canada on its own ADP. Guyana local.",
              stall: "Payroll only runs what it receives.",
              keep: true,
            },
            {
              name: "Swipe clock",
              role: "Maintenance attendance",
              body: "IT keeps the infrastructure. Reports go to administrators.",
              stall: "No roster, no leave context — every row reviewed.",
              keep: false,
            },
            {
              name: "Excel",
              role: "Parallel roster",
              body: "Ground schedules by email. Crew stays in NAVBLUE.",
              stall: "Planned hours never meet actual hours automatically.",
              keep: false,
            },
          ].map((col) => (
            <article
              key={col.name}
              className="flex flex-col p-8 min-h-[420px]"
              style={{
                border: `2px solid ${col.keep ? v2.teal : v2.line}`,
                background: col.keep ? "rgba(14,124,132,0.06)" : "transparent",
              }}
            >
              <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: col.keep ? v2.teal : v2.coral }}>
                {col.role}
              </p>
              <p className="v2-serif text-[36px] mt-2">{col.name}</p>
              <p className="text-[17px] mt-4 leading-relaxed flex-1" style={{ color: v2.inkMuted }}>
                {col.body}
              </p>
              <p className="text-[16px] pt-6 mt-auto border-t" style={{ borderColor: v2.line, color: v2.ink }}>
                {col.stall}
              </p>
            </article>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "hours",
    nav: "270 hours",
    tone: "midnight",
    content: (
      <div className={pad} style={{ background: v2.midnight, color: "#fff" }}>
        <Kicker dark>Discovery accounting</Kicker>
        <p className="v2-serif font-light leading-none" style={{ fontSize: "200px", color: v2.amber }}>
          270
        </p>
        <p className="text-[28px] opacity-80 -mt-4 mb-10">combined hours in the reference scenario</p>
        <div className="rounded-sm px-6 py-5 max-w-[800px]" style={{ background: v2.paper }}>
          <HoursStackBar />
        </div>
        <div className="grid grid-cols-2 gap-10 mt-12 max-w-[1000px]">
          <div className="p-8 border" style={{ borderColor: strokeDark }}>
            <p className="text-[14px] uppercase tracking-widest opacity-60">If the week repeats yearly</p>
            <p className="v2-serif text-[52px] mt-2" style={{ color: v2.amber }}>
              {formatTTDCompact(acct.custoAnual_TTD)}
            </p>
            <p className="text-[15px] opacity-55 mt-2">
              {formatTTD(acct.salarioMensalMedio_TTD)} gross · {formatHourlyTTD(acct.custoHora_TTD)}/h · illustrative
            </p>
          </div>
          <div className="p-8 border" style={{ borderColor: strokeDark }}>
            <p className="text-[14px] uppercase tracking-widest opacity-60">At 50% less verification</p>
            <p className="v2-serif text-[44px] mt-2">{formatTTD(acct.custoRecuperacion50_TTD)}</p>
            <p className="text-[15px] opacity-55 mt-2">
              ~{acct.fteRecuperacion50.toFixed(1)} FTE capacity — not a headcount cut. HR range 193–276 h.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "pains",
    nav: "Five pains",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>What we heard</Kicker>
        <H>Five pains with an owner</H>
        <ol className="mt-4 space-y-0 max-w-[1100px]">
          {[
            { n: "01", t: "Every overtime row reconciled", m: "20 admins · 8–12 h each week" },
            { n: "02", t: "Second HR check before Payroll", m: "Talent Support · ~3 h/week" },
            { n: "03", t: "Hire is a handover", m: "No budget link · IT ticket by hand" },
            { n: "04", t: "Salary math off-system", m: "Spreadsheets until ministerial approval" },
            { n: "05", t: "Licenses after exit", m: "Owner-by-owner reconciliation" },
          ].map((row) => (
            <li
              key={row.n}
              className="grid grid-cols-[72px_1fr_auto] gap-8 items-baseline py-7 border-b"
              style={{ borderColor: v2.line }}
            >
              <span className="v2-serif text-[32px]" style={{ color: v2.coral }}>
                {row.n}
              </span>
              <span className="v2-serif text-[32px] leading-tight">{row.t}</span>
              <span className="text-[15px] text-right whitespace-nowrap" style={{ color: v2.inkMuted }}>
                {row.m}
              </span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "week",
    nav: "Phase 1 week",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>Phase 1</Kicker>
        <H>Review the exception. Send the rest.</H>
        <p className="text-[18px] mb-8 max-w-[800px]" style={{ color: v2.inkMuted }}>
          Sandbox in the room · ground & maintenance staff · not crew
        </p>
        <div className="grid grid-cols-4 gap-5">
          {[
            { n: "1", title: "Clean match", desc: "Shift and clock agree. Row stays closed." },
            { n: "2", title: "Supported OT", desc: "Extra hours sit in approved pile." },
            { n: "3", title: "One discrepancy", desc: "Claim vs swipe — investigation only." },
            { n: "4", title: "Leave explains", desc: "Approved day off ≠ missing card." },
          ].map((scene) => (
            <div
              key={scene.n}
              className="p-6 min-h-[280px] flex flex-col"
              style={{ border: `1px solid ${v2.line}`, background: "#fff" }}
            >
              <span
                className="v2-serif text-[48px] leading-none"
                style={{ color: scene.n === "3" ? v2.coral : v2.teal }}
              >
                {scene.n}
              </span>
              <p className="v2-serif text-[26px] mt-4">{scene.title}</p>
              <p className="text-[15px] mt-3 leading-relaxed mt-auto" style={{ color: v2.inkMuted }}>
                {scene.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "reports",
    nav: "Reports",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>Operations & finance</Kicker>
        <H>Exception views, not another spreadsheet</H>
        <p className="text-[20px] -mt-2 mb-2 max-w-[700px]" style={{ color: v2.inkMuted }}>
          Planned vs actual, overtime by department, absence, coverage — opened from one layer.
        </p>
        <V2Reports />
      </div>
    ),
  },
  {
    id: "file",
    nav: "The file",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>Integration</Kicker>
        <H>Factorial prepares. ADP pays.</H>
        <div className="flex items-stretch gap-6 max-w-[1050px] mt-6">
          {[
            { t: "Factorial", s: "Shifts · exceptions · approvals" },
            { t: "Davyn", s: "Local delivery · API checks" },
            { t: "ADP", s: "Tax · payment · jurisdictions" },
          ].map((box, i) => (
            <div key={box.t} className="flex items-center gap-4 flex-1">
              <div
                className="flex-1 p-8 text-center"
                style={{ border: `2px solid ${i === 2 ? v2.teal : v2.line}`, background: i === 0 ? "rgba(255,53,94,0.05)" : "white" }}
              >
                <p className="v2-serif text-[30px]">{box.t}</p>
                <p className="text-[14px] mt-2" style={{ color: v2.inkMuted }}>
                  {box.s}
                </p>
              </div>
              {i < 2 && <span className="text-[24px] opacity-40">→</span>}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <IntegrationLine />
        </div>
        <p className="text-[16px] mt-8" style={{ color: v2.inkMuted }}>
          SAP receives workforce cost later · crew certificates stay in NAVBLUE
        </p>
      </div>
    ),
  },
  {
    id: "limits",
    nav: "Guardrails",
    tone: "paper",
    content: (
      <div className={pad} style={{ background: v2.paper, color: v2.ink }}>
        <Kicker>What we will not claim in December</Kicker>
        <H>Clear boundaries build trust</H>
        <ul className="grid grid-cols-2 gap-x-16 gap-y-8 mt-6 max-w-[1100px]">
          {[
            { h: "NAVBLUE / RIDO", b: "Crew pairing, certificates, 13th cabin cycle — regulatory source." },
            { h: "SAP", b: "Ledger stays. Phase 3 brings workforce cost after Finance maps centers." },
            { h: "Swipe hardware", b: "Keep on premise if the feed is viable. No live API claim until IT confirms." },
            { h: "Factorial One & security", b: "Interaction layer and hosting pack — Phase 2+, separate IT Security document." },
          ].map((item) => (
            <li key={item.h}>
              <p className="v2-serif text-[28px]" style={{ color: v2.teal }}>
                {item.h}
              </p>
              <p className="text-[17px] mt-2 leading-relaxed" style={{ color: v2.inkMuted }}>
                {item.b}
              </p>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "compare",
    nav: "Before / after",
    tone: "paper",
    content: (
      <div className="grid grid-cols-2 h-full">
        <div className="px-12 py-16 flex flex-col justify-center border-r" style={{ background: "#E8E4DC", borderColor: v2.line }}>
          <p className="text-[12px] uppercase tracking-[0.3em] mb-4" style={{ color: v2.coral }}>
            Today
          </p>
          <p className="v2-serif text-[40px] leading-tight mb-8" style={{ color: v2.ink }}>
            Every row touched twice
          </p>
          <ul className="space-y-4 text-[17px]" style={{ color: v2.inkMuted }}>
            {["Excel roster", "Swipe pulled by hand", "All overtime reconciled", "File rebuilt into ADP", "December slip to next month"].map(
              (line) => (
                <li key={line} className="flex gap-3">
                  <span style={{ color: v2.coral }}>—</span>
                  {line}
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="px-12 py-16 flex flex-col justify-center" style={{ background: v2.paper }}>
          <p className="text-[12px] uppercase tracking-[0.3em] mb-4" style={{ color: v2.teal }}>
            With Factorial
          </p>
          <p className="v2-serif text-[40px] leading-tight mb-8" style={{ color: v2.ink }}>
            Same owners, short queue
          </p>
          <ul className="space-y-4 text-[17px]" style={{ color: v2.inkMuted }}>
            {["Shared non-crew schedule", "Clock next to plan", "Exceptions only", "Validated inputs to ADP", "Cut-off risk flagged early"].map(
              (line) => (
                <li key={line} className="flex gap-3">
                  <span style={{ color: v2.teal }}>—</span>
                  {line}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "close",
    nav: "Close",
    tone: "midnight",
    content: (
      <div className={pad} style={{ background: v2.midnight, color: "#fff" }}>
        <Kicker dark>10 December</Kicker>
        <H dark size="xl">
          Walk your week in the sandbox.
        </H>
        <p className="text-[24px] opacity-75 max-w-[780px] leading-relaxed">
          Phase 1 proves hours to payroll. Hiring, IT tasks, and workforce cost follow when the first bottleneck is visible.
        </p>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-[1000px]">
          <div className="p-6 border" style={{ borderColor: strokeDark }}>
            <p className="text-[12px] uppercase tracking-widest opacity-55">Next in room</p>
            <p className="v2-serif text-[22px] mt-2">Sandbox credentials</p>
          </div>
          <div className="p-6 border" style={{ borderColor: strokeDark }}>
            <p className="text-[12px] uppercase tracking-widest opacity-55">After session</p>
            <p className="v2-serif text-[22px] mt-2">Security pack for IT</p>
          </div>
          <div className="p-6 border" style={{ borderColor: strokeDark }}>
            <p className="text-[12px] uppercase tracking-widest opacity-55">Product film</p>
            <a
              href={`https://www.youtube.com/watch?v=${d.closingVideoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-serif text-[22px] mt-2 inline-block underline underline-offset-4 decoration-[#FF355E]"
            >
              Watch on YouTube →
            </a>
          </div>
        </div>
        <p className="mt-14 text-[16px] opacity-50">{d.emailVendedor}</p>
      </div>
    ),
  },
];