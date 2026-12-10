import { Fragment, ReactNode } from "react";
import { Check, X, AlertTriangle, Shield, Server, Brain, Lock, Cpu, Database, Cloud, Fingerprint, Wifi, FileText, Eye, BarChart3, Zap, Link2, Monitor, Video, Award, Rocket } from "lucide-react";
import { DEFAULT_VALUES, DISCOVERY_ACCOUNTING } from "@/utils/constants";
import { ReportsGallery } from "./ReportsGallery";

/** Caribbean Airlines business case. Layout matches the proposal template. Copy comes from the discovery diagnosis. */

const d = DEFAULT_VALUES;
const acct = DISCOVERY_ACCOUNTING;
const formatTTD = (value: number) =>
  `TT$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const formatTTDCompact = (value: number) => `TT$${Math.round(value / 1000)}k`;
const formatHourlyTTD = (value: number) =>
  `TT$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export interface SlideData {
  id: string;
  title: string;
  summary: string;
  icon: ReactNode;
  gradient: string;
  content: ReactNode;
  bg: "dark" | "neutral" | "light";
}

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-[18px] tracking-[0.28em] uppercase mb-5 font-semibold text-[#FF355E]">{children}</p>
);

const SlideTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[64px] font-light leading-[1.08] mb-8 max-w-[1500px]">{children}</h2>
);

const SlideSubtitle = ({ children }: { children: ReactNode }) => (
  <p className="text-[36px] opacity-80 font-light leading-relaxed max-w-[1200px]">{children}</p>
);

export const slides: SlideData[] = [
  {
    id: "cover",
    title: "Caribbean Airlines",
    summary: "A workforce layer between operations and payroll",
    icon: <FileText size={24} />,
    gradient: "from-[hsl(347,100%,20%)] to-[hsl(347,80%,10%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Business case</SectionLabel>
        <h1 className="text-[96px] font-light leading-[1.1] mb-8 max-w-[1500px]">
          {d.empresa}
        </h1>
        <p className="opacity-80 font-light mb-6 text-6xl">
          From the shift to the payroll input
        </p>
        <p className="opacity-90 font-light text-3xl max-w-[1100px]">
          ADP still pays. SAP still books. NAVBLUE still rosters crew. The manual rebuild in between is the case.
        </p>
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-[1100px]">
          {[
            { k: "ADP", v: "Still pays" },
            { k: "SAP", v: "Still books" },
            { k: "NAVBLUE", v: "Still rosters crew" },
          ].map((item) => (
            <div key={item.k} className="border border-white/15 px-6 py-5">
              <p className="text-[14px] tracking-[0.2em] uppercase text-[#FF355E] mb-2">{item.k}</p>
              <p className="text-[26px] font-light">{item.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex items-end justify-between max-w-[1100px]">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 border border-white/30 flex items-center justify-center">
              <span className="text-[24px] font-light">F</span>
            </div>
            <div>
              <p className="text-[28px]">{d.vendedor}</p>
              <p className="text-[16px] opacity-75">{d.cargoVendedor}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[22px]">10 December 2026</p>
            <p className="text-[16px] opacity-75">12:00 Trinidad</p>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "timeline",
    title: "Caribbean Airlines",
    summary: "From BWIA to a multi-jurisdiction carrier. Public milestones only.",
    icon: <BarChart3 size={24} />,
    gradient: "from-[hsl(347,70%,18%)] to-[hsl(200,40%,12%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>The carrier</SectionLabel>
        <SlideTitle>A regional airline with more than one system of record</SlideTitle>
        <div className="relative mt-4">
          <div className="absolute top-[28px] left-0 right-0 h-[2px] bg-white/20" />
          <div className="grid grid-cols-7 gap-3">
            {[
              { year: "1939", label: "BWIA", desc: "Predecessor carrier", highlight: false },
              { year: "2006", label: "Incorporated", desc: "Trinidad and Tobago", highlight: false },
              { year: "2007", label: "First flights", desc: "Operations from 1 January", highlight: false },
              { year: "2011", label: "Air Jamaica", desc: "Acquisition completed", highlight: false },
              { year: "2020", label: "Rebrand", desc: "Hummingbird identity", highlight: false },
              { year: "2023", label: "Fleet", desc: "737-800 retired for MAX", highlight: false },
              { year: "2026", label: "Workforce", desc: "One layer for the employee lifecycle", highlight: true },
            ].map((item) => (
              <div key={item.year} className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 relative z-10 ${item.highlight ? "bg-[#FF355E] text-white" : "border-2 border-white/30 bg-[hsl(240,24%,13%)] text-white"}`}>
                  <span className="text-[15px] font-semibold">{item.year}</span>
                </div>
                <h4 className={`text-[20px] font-medium mb-2 ${item.highlight ? "text-[#FF355E]" : "text-white"}`}>{item.label}</h4>
                <p className="text-[15px] leading-snug opacity-80 max-w-[180px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-6 mt-14 border-t border-white/15 pt-8">
          {[
            { stat: "Piarco", label: "Home hub, with Kingston" },
            { stat: "5", label: "Jurisdictions in this HR scope" },
            { stat: "12", label: "Payroll cycles, general staff" },
            { stat: "13", label: "Payroll cycles, cabin crew" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-[42px] font-light">{s.stat}</p>
              <p className="text-[16px] opacity-75 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "next-scale",
    title: "The moment",
    summary: "IT and HR have already named the bottleneck. Phase 1 is operations to payroll.",
    icon: <Zap size={24} />,
    gradient: "from-[hsl(160,60%,15%)] to-[hsl(200,50%,10%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>10 December</SectionLabel>
        <SlideTitle>The pay run is not the bottleneck. Preparing it is.</SlideTitle>
        <div className="grid grid-cols-2 gap-16 mt-6">
          <div>
            <p className="text-[24px] opacity-75 leading-[1.8] mb-8">
              Hari Kumar’s team, Damian Ramlogan, Anthony, and Annalisa Figueroa walked two discovery sessions. The employee lifecycle is already partly digital. The handoffs between departments are not.
            </p>
            <p className="text-[24px] opacity-75 leading-[1.8] mb-8">
              About <strong className="opacity-100">20 departmental administrators</strong> still reconcile overtime against swipe records. Talent Support checks the same work again before Payroll sees it.
            </p>
            <p className="text-[24px] opacity-75 leading-[1.8]">
              Phase 1 is that path. Hiring, IT provisioning, and workforce cost come after the first bottleneck is visible.
            </p>
          </div>
          <div className="space-y-6">
            <div className="border border-white/15 p-8">
              <p className="text-[16px] opacity-75 uppercase tracking-widest mb-4">Today</p>
              <div className="space-y-4">
                {["Excel rosters outside crew operations", "Swipe cards checked line by line", "IT tickets raised by hand at hire", "Payroll inputs rebuilt every cycle"].map((item) => (
                  <p key={item} className="text-[20px] opacity-65 flex items-center gap-3">
                    <X size={18} className="opacity-75 shrink-0" /> {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="border border-white/25 bg-white/5 p-8">
              <p className="text-[16px] opacity-75 uppercase tracking-widest mb-4">With Factorial</p>
              <div className="space-y-4">
                {["Planned hours, clocks, and leave in one week", "Managers review exceptions", "Talent Support approves a short queue", "ADP receives a prepared input pack"].map((item) => (
                  <p key={item} className="text-[20px] opacity-90 flex items-center gap-3">
                    <Check size={18} className="opacity-70 shrink-0" /> {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "context-overview",
    title: "Current state",
    summary: "Specialized systems already exist. The employee lifecycle between them is manual.",
    icon: <Eye size={24} />,
    gradient: "from-[hsl(347,60%,25%)] to-[hsl(347,50%,12%)]",
    bg: "light",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Context</SectionLabel>
        <SlideTitle>The work is digitized. The handoffs are not.</SlideTitle>
        <div className="grid grid-cols-2 gap-16 mt-4">
          <div>
            <p className="text-[26px] opacity-70 leading-[1.7] mb-8">
              Caribbean Airlines runs HR, payroll, finance, and crew on purpose-built systems. ADP holds employee records and payroll where it is deployed. SAP holds the books. NAVBLUE / RIDO holds crew and certificates.
            </p>
            <p className="text-[26px] opacity-70 leading-[1.7]">
              What is missing is the operational layer that connects a hire, a shift, an overtime claim, an IT task, and a payroll input without someone retyping the same fact.
            </p>
          </div>
          <div className="space-y-5">
            {[
              { icon: "⏱️", title: "Overtime checked twice", desc: "Department administrators, then Talent Support, then Payroll." },
              { icon: "📅", title: "Rosters in Excel", desc: "Ground and station schedules move by email. Crew stays on its own system." },
              { icon: "💻", title: "IT hears about hires late", desc: "Equipment, mailboxes, and licenses start from a manual ticket." },
              { icon: "📄", title: "Documents on the side", desc: "Nitro or a separate signature, then a manual upload to ADP." },
              { icon: "📊", title: "Cost assembled by hand", desc: "A full employee-cost view means asking several departments." },
            ].map((item) => (
              <div key={item.title} className="flex gap-5 border border-foreground/15 p-5">
                <span className="text-[30px] shrink-0">{item.icon}</span>
                <div>
                  <h4 className="text-[22px] font-medium mb-1">{item.title}</h4>
                  <p className="text-[19px] opacity-60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "context-tools",
    title: "Systems today",
    summary: "ADP, the legacy clock, and Excel. Each one does a job. None of them closes the loop.",
    icon: <AlertTriangle size={24} />,
    gradient: "from-[hsl(37,80%,25%)] to-[hsl(37,60%,12%)]",
    bg: "neutral",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Diagnosis</SectionLabel>
        <SlideTitle>What stays, and where the work piles up</SlideTitle>
        <div className="grid grid-cols-3 gap-10 mt-6">
          <div className="border border-white/20 p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 border border-white/25 flex items-center justify-center">
                <span className="text-[24px] font-light">ADP</span>
              </div>
              <div>
                <h3 className="text-[28px] font-medium">ADP</h3>
                <p className="text-[16px] opacity-75 uppercase tracking-widest">Records and payroll</p>
              </div>
            </div>
            <p className="text-[20px] opacity-70 leading-relaxed mb-6">
              Workforce Now covers the US, Trinidad, and Jamaica. Canada is a separate ADP payroll. Guyana is outside ADP.
            </p>
            <div className="space-y-3 border-t border-white/15 pt-5">
              <p className="text-[16px] opacity-75 uppercase tracking-widest mb-3">Where it waits</p>
              {["Recruitment reporting is limited", "Onboarding module is not fully used", "Salary changes are calculated outside", "Payroll can only run what it receives"].map((l) => (
                <p key={l} className="text-[18px] opacity-65 flex items-center gap-3">
                  <X size={16} className="opacity-75 shrink-0" /> {l}
                </p>
              ))}
            </div>
          </div>

          <div className="border border-white/20 p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 border border-white/25 flex items-center justify-center">
                <Fingerprint size={24} className="opacity-80" />
              </div>
              <div>
                <h3 className="text-[28px] font-medium">Swipe clock</h3>
                <p className="text-[16px] opacity-75 uppercase tracking-widest">Maintenance attendance</p>
              </div>
            </div>
            <p className="text-[20px] opacity-70 leading-relaxed mb-6">
              A legacy on-premise clock records swipes. IT keeps the infrastructure and hands reports to administrators.
            </p>
            <div className="space-y-3 border-t border-white/15 pt-5">
              <p className="text-[16px] opacity-75 uppercase tracking-widest mb-3">What it cannot do</p>
              {["It does not know the roster", "It does not know approved leave", "Overtime is matched by hand", "Every row is reviewed, not the exceptions"].map((l) => (
                <p key={l} className="text-[18px] opacity-65 flex items-center gap-3">
                  <AlertTriangle size={16} className="opacity-75 shrink-0" /> {l}
                </p>
              ))}
            </div>
          </div>

          <div className="border border-white/20 p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 border border-white/25 flex items-center justify-center">
                <span className="text-[24px] font-light">XL</span>
              </div>
              <div>
                <h3 className="text-[28px] font-medium">Excel</h3>
                <p className="text-[16px] opacity-75 uppercase tracking-widest">The parallel roster</p>
              </div>
            </div>
            <p className="text-[20px] opacity-70 leading-relaxed mb-6">
              Station and department schedules live in spreadsheets and email. Crew scheduling stays in NAVBLUE.
            </p>
            <div className="space-y-3 border-t border-white/15 pt-5">
              <p className="text-[16px] opacity-75 uppercase tracking-widest mb-3">The exposure</p>
              {["Planned hours never meet actual hours", "Each station keeps its own file", "December cut-offs slip overtime", "Managers verify instead of manage"].map((l) => (
                <p key={l} className="text-[18px] opacity-65 flex items-center gap-3">
                  <X size={16} className="opacity-75 shrink-0" /> {l}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "context-impact",
    title: "Operational impact",
    summary: "Time, payment risk, and no view of workforce cost before the pay run.",
    icon: <BarChart3 size={24} />,
    gradient: "from-[hsl(184,80%,18%)] to-[hsl(184,60%,8%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>The impact</SectionLabel>
        <SlideTitle>Three consequences the sessions named</SlideTitle>
        <div className="grid grid-cols-3 gap-10 mt-8">
          <div className="border border-white/20 p-10">
            <div className="w-16 h-16 border border-white/25 flex items-center justify-center mb-6">
              <span className="text-[32px]">⏱️</span>
            </div>
            <h3 className="text-[28px] font-medium mb-3">Hours on verification</h3>
            <p className="text-[21px] opacity-70 leading-relaxed">
              The working figure from the HR session is 270 hours in a reference period, mostly overtime verification. That time is spent reconstructing facts the clock and the roster already produced.
            </p>
          </div>
          <div className="border border-white/20 p-10">
            <div className="w-16 h-16 border border-white/25 flex items-center justify-center mb-6">
              <span className="text-[32px]">💸</span>
            </div>
            <h3 className="text-[28px] font-medium mb-3">Pay that slips a cycle</h3>
            <p className="text-[21px] opacity-70 leading-relaxed">
              Short December deadlines already push some overtime into the next month. A late or disputed claim becomes a delayed payment, not a managed exception.
            </p>
          </div>
          <div className="border border-white/20 p-10">
            <div className="w-16 h-16 border border-white/25 flex items-center justify-center mb-6">
              <span className="text-[32px]">🧩</span>
            </div>
            <h3 className="text-[28px] font-medium mb-3">No single employee cost</h3>
            <p className="text-[21px] opacity-70 leading-relaxed">
              IT said a consolidated employee-cost report means collecting files from several departments and analysing them by hand. SAP never sees a clean workforce number.
            </p>
          </div>
        </div>
        <div className="mt-12 border border-white/15 p-8 text-center">
          <p className="text-[26px] opacity-75 font-light leading-relaxed max-w-[1200px] mx-auto">
            The first case is narrower than the whole lifecycle. <strong className="opacity-100">Close the path from hours to payroll, then extend it.</strong>
          </p>
        </div>
      </div>
    ),
  },

  {
    id: "problems",
    title: "Five pains",
    summary: "Overtime, handoffs, onboarding, compensation, and cost visibility.",
    icon: <X size={24} />,
    gradient: "from-[hsl(0,70%,25%)] to-[hsl(0,50%,12%)]",
    bg: "neutral",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>What we heard</SectionLabel>
        <SlideTitle>Five pains with a number or an owner</SlideTitle>
        <div className="grid grid-cols-6 gap-6 mt-4">
          {[
            { title: "Every overtime row", impact: "20 admins, 8–12 h each week", desc: "Submitted hours are checked against swipe reports before a manager can approve them." },
            { title: "A second HR check", impact: "Talent Support, ~3 h a week", desc: "Eleven to twelve people verify again before Payroll receives the file." },
            { title: "Hire is a handover", impact: "No link to budget or IT", desc: "Talent Acquisition stops at selection. Onboarding, documents, and provisioning start over." },
            { title: "Salary math off-system", impact: "Ministerial approval", desc: "Performance scores become compensation in spreadsheets, then Payroll is told the result." },
            { title: "Licenses after exit", impact: "Manual owner-by-owner check", desc: "Separated employees can keep software until someone reconciles the lists." },
          ].map((p, i) => (
            <div key={p.title} className={`border border-white/20 p-8 ${i < 3 ? "col-span-2" : "col-span-3"}`}>
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle size={24} className="opacity-65" />
                <h3 className="text-[26px] font-normal">{p.title}</h3>
              </div>
              <p className="text-[20px] opacity-75 leading-relaxed mb-5">{p.desc}</p>
              <p className="text-[18px] opacity-80 border-t border-white/15 pt-4">
                {p.impact}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "cost-analysis",
    title: "The hours",
    summary: "270 combined hours, translated at TT$9,500 monthly gross. Illustration, not a promised saving.",
    icon: <BarChart3 size={24} />,
    gradient: "from-[hsl(347,90%,22%)] to-[hsl(0,70%,15%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Discovery accounting</SectionLabel>
        <SlideTitle>270 hours. What that costs in TT$.</SlideTitle>

        <div className="grid grid-cols-2 gap-16 mt-4">
          <div>
            <h3 className="text-[26px] font-medium opacity-80 mb-6">The scenario used on the call</h3>
            <div className="border border-white/20 p-8 space-y-4">
              <div className="flex justify-between text-[22px]">
                <span className="opacity-65">Department administrators</span>
                <span className="font-medium">20 × 12 h</span>
              </div>
              <div className="flex justify-between text-[22px]">
                <span className="opacity-65">Talent Support check</span>
                <span className="font-medium">10 × 3 h</span>
              </div>
              <div className="flex justify-between text-[22px] border-t border-white/15 pt-4">
                <span className="opacity-75 font-medium">Combined total (the group)</span>
                <span className="font-medium text-[24px]">270 h</span>
              </div>
              <p className="text-[17px] opacity-60 leading-snug">
                Not 270 hours per person. One reference period for everyone involved.
              </p>
              <div className="flex justify-between text-[22px]">
                <span className="opacity-65">Full range from HR (hours only)</span>
                <span className="font-medium">193–276 h</span>
              </div>
              <div className="flex justify-between text-[22px] border-t border-white/15 pt-4">
                <span className="opacity-75 font-medium">If 270 h repeats weekly</span>
                <span className="font-medium text-[24px]">{acct.horasAnuaisSeRepeteSemanal.toLocaleString("en-US")} h / year</span>
              </div>
              <div className="flex justify-between text-[22px]">
                <span className="opacity-65">That reference period at {formatHourlyTTD(acct.custoHora_TTD)}/h</span>
                <span className="font-medium">{formatTTD(acct.custoReferencia_TTD)}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[26px] font-medium opacity-80 mb-6">If the week repeats, every year</h3>
            <div className="border border-white/25 bg-white/10 p-10 text-center mb-8">
              <p className="text-[20px] opacity-80 mb-2">Annual verification load (illustrative)</p>
              <p className="text-[80px] font-light leading-none">{formatTTDCompact(acct.custoAnual_TTD)}</p>
              <p className="text-[18px] opacity-75 mt-3">
                {formatTTD(acct.salarioMensalMedio_TTD)} monthly gross · {formatHourlyTTD(acct.custoHora_TTD)} per hour · {acct.horasMesTrabalho} h month
              </p>
            </div>
            <div className="border border-white/20 p-8 text-center mb-8">
              <p className="text-[20px] opacity-80 mb-2">At 50% less verification</p>
              <p className="text-[52px] font-light leading-none">{formatTTD(acct.custoRecuperacion50_TTD)}</p>
              <p className="text-[18px] opacity-75 mt-3">
                ~{acct.fteRecuperacion50.toFixed(1)} FTE capacity · 7,020 hours a year at 2,080 h per FTE
              </p>
            </div>
            <div className="border border-white/15 p-6">
              <p className="text-[18px] opacity-80 uppercase tracking-widest mb-4">Read this carefully</p>
              <div className="space-y-3">
                {[
                  "25% is 1.7 FTE. 75% is 5.1 FTE. Same 270-hour base.",
                  "Monthly gross salary only. No NIS, health, or pension loaded.",
                  "Annual TT$ only if the 270-hour week repeats every week.",
                  "Capacity figures, not a headcount cut. Recruiting and onboarding are not in the 270.",
                ].map((c) => (
                  <p key={c} className="text-[19px] opacity-65 flex items-start gap-3">
                    <AlertTriangle size={18} className="opacity-80 shrink-0 mt-1" /> {c}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-white/15 p-5 text-center">
          <p className="text-[22px] opacity-70 font-light">
            Commercial price follows the seat count. <strong className="opacity-100">It is not on this page because it was not in the session.</strong>
          </p>
        </div>
      </div>
    ),
  },

  {
    id: "solution",
    title: "Phase 1",
    summary: "Exception-based overtime, then a payroll input pack for ADP.",
    icon: <Zap size={24} />,
    gradient: "from-[hsl(184,90%,20%)] to-[hsl(184,70%,10%)]",
    bg: "light",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>The response</SectionLabel>
        <SlideTitle>Review the exception. Send the rest.</SlideTitle>

        <div className="border-2 border-foreground/25 bg-foreground/[0.06] p-6 mb-10 flex items-center justify-between">
          <div>
            <p className="text-[22px] font-medium opacity-90 mb-1">Sandbox for the 10 December session, 12:00 Trinidad time</p>
            <p className="text-[18px] opacity-80">Login is shared in the room. The environment is ground and maintenance staff, not crew.</p>
          </div>
          <a
            href={`mailto:${d.emailVendedor}?subject=Caribbean%20Airlines%20sandbox`}
            className="shrink-0 bg-foreground text-background px-8 py-4 text-[20px] font-medium hover:opacity-90 transition-opacity"
          >
            Ask for access →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-16">
          <div>
            <h3 className="text-[28px] font-normal mb-8 opacity-80">What the week should show</h3>
            <div className="space-y-4">
              {[
                { label: "A clean match", desc: "Planned shift and clock agree. No one opens the row.", url: "https://help.factorialhr.com/en_US/time-tracking" },
                { label: "Overtime the clock supports", desc: "Extra hours sit in the approved pile because attendance matches.", url: "https://help.factorialhr.com/en_US/about-time-tracking-policies" },
                { label: "One discrepancy", desc: "Claimed hours and the swipe do not match. This is the investigation.", url: "https://help.factorialhr.com/en_US/shift-management" },
                { label: "Leave that explains an absence", desc: "An approved day off is not treated as a missing card.", url: "https://help.factorialhr.com/en_US/absences-approvals" },
              ].map((f) => (
                <a
                  key={f.label}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 border border-foreground/15 p-6 hover:border-foreground/35 hover:bg-foreground/[0.04] transition-all group cursor-pointer"
                >
                  <Check size={24} className="opacity-60 shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="text-[24px] font-medium opacity-90 group-hover:opacity-100 transition-opacity">{f.label}</p>
                    <p className="text-[19px] opacity-80 mt-1">{f.desc}</p>
                  </div>
                  <span className="text-[18px] opacity-70 group-hover:opacity-70 shrink-0 mt-1 transition-opacity">
                    Product guide
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[28px] font-normal mb-8 opacity-80">What changes in the cycle</h3>
            <div className="space-y-6">
              {[
                { title: "Administrators see exceptions", desc: "The queue is the mismatch, the late claim, and the cut-off risk." },
                { title: "Talent Support keeps the decision", desc: "Approval stays. The retype of every hour does not." },
                { title: "ADP receives inputs", desc: "Statutory pay, tax, and payment stay in ADP. Canada stays on its own ADP." },
              ].map((g) => (
                <div key={g.title} className="border border-foreground/15 p-8">
                  <h4 className="text-[26px] font-normal mb-2">{g.title}</h4>
                  <p className="text-[22px] opacity-60">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "reports",
    title: "Operational reports",
    summary: "The views managers asked for: hours, overtime, absence, and headcount.",
    icon: <BarChart3 size={24} />,
    gradient: "from-[hsl(184,40%,95%)] to-[hsl(347,30%,92%)]",
    bg: "light",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>What finance and operations can open</SectionLabel>
        <SlideTitle>Exception reports, not another spreadsheet</SlideTitle>
        <p className="text-[28px] opacity-90 font-light leading-snug max-w-[1200px]">
          Planned versus actual hours, overtime by department, absence, and coverage.
        </p>
        <ReportsGallery />
      </div>
    ),
  },

  {
    id: "integration",
    title: "ADP stays",
    summary: "Factorial prepares the workforce file. ADP pays. SAP receives the cost view.",
    icon: <Link2 size={24} />,
    gradient: "from-[hsl(37,70%,22%)] to-[hsl(37,50%,10%)]",
    bg: "neutral",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>How it connects</SectionLabel>
        <SlideTitle>ADP stays. Factorial prepares the file.</SlideTitle>

        <div className="flex items-center justify-center gap-0 mt-6">
          <div className="w-[380px] border border-white/25 bg-white/10 p-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 border border-white/25 flex items-center justify-center">
              <span className="text-[24px] font-light">F</span>
            </div>
            <p className="text-[26px] font-medium mb-1">Factorial</p>
            <p className="text-[15px] opacity-80 uppercase tracking-[0.2em] mb-4">Workforce layer</p>
            <div className="space-y-2 text-left">
              {["Shifts and attendance", "Overtime exceptions", "Approvals", "Payroll-ready inputs"].map((item) => (
                <p key={item} className="text-[17px] opacity-70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-center px-3">
            <div className="w-12 h-px bg-white/25" />
            <span className="text-[16px] opacity-70">→</span>
          </div>

          <div className="border border-white/30 bg-white/10 px-6 py-6 text-center min-w-[200px]">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" />
              <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
              <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{ animationDelay: "0.6s" }} />
            </div>
            <p className="text-[20px] font-medium opacity-80">Davyn</p>
            <p className="text-[15px] opacity-80 mt-1">Implementation partner</p>
            <div className="border-t border-white/15 mt-3 pt-3 space-y-1">
              <p className="text-[14px] opacity-75">Local delivery</p>
              <p className="text-[14px] opacity-75">Integration design</p>
              <p className="text-[14px] opacity-75">Subject to API checks</p>
            </div>
          </div>

          <div className="flex items-center px-3">
            <span className="text-[16px] opacity-70">→</span>
            <div className="w-12 h-px bg-white/25" />
          </div>

          <div className="w-[380px] border border-white/25 bg-white/10 p-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 border border-white/25 flex items-center justify-center">
              <span className="text-[24px] font-light">ADP</span>
            </div>
            <p className="text-[26px] font-medium mb-1">ADP</p>
            <p className="text-[15px] opacity-80 uppercase tracking-[0.2em] mb-4">Payroll execution</p>
            <div className="space-y-2 text-left">
              {["US, Trinidad, Jamaica", "Canada on its own ADP", "Tax and payment", "Guyana stays local for now"].map((item) => (
                <p key={item} className="text-[17px] opacity-70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-3 mt-8 pt-6 border-t border-white/15">
          {[
            { label: "Hours", dir: "→", desc: "To payroll inputs" },
            { label: "Overtime", dir: "→", desc: "Approved only" },
            { label: "Absence", dir: "→", desc: "Explains the gap" },
            { label: "Changes", dir: "→", desc: "After approval" },
            { label: "Documents", dir: "↔", desc: "Employee file" },
            { label: "Master data", dir: "↔", desc: "Agreed with ADP" },
            { label: "Cost view", dir: "→", desc: "Toward SAP" },
          ].map((f) => (
            <div key={f.label} className="text-center border border-white/15 p-3">
              <p className="text-[24px] font-light opacity-70 mb-1">{f.dir}</p>
              <p className="text-[17px] font-medium opacity-80">{f.label}</p>
              <p className="text-[14px] opacity-75 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "zkteco",
    title: "Attendance",
    summary: "The swipe stays if it can feed Factorial. The reconciliation does not stay manual.",
    icon: <Fingerprint size={24} />,
    gradient: "from-[hsl(347,70%,18%)] to-[hsl(184,60%,12%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Time capture</SectionLabel>
        <SlideTitle>From the card to an exception</SlideTitle>

        <div className="flex items-center justify-center gap-0 mt-6 mb-8">
          <div className="w-[280px] border border-white/25 bg-white/10 p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 border border-white/25 flex items-center justify-center">
              <Fingerprint size={24} className="opacity-80" />
            </div>
            <p className="text-[22px] font-medium mb-1">Swipe clock</p>
            <p className="text-[14px] opacity-80 uppercase tracking-[0.2em] mb-3">On premise today</p>
            <div className="space-y-1.5 text-left">
              {["Maintenance & Engineering", "IT owns the infrastructure", "Reports go to administrators", "Keep it if the feed is viable"].map((item) => (
                <p key={item} className="text-[15px] opacity-65 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center px-2">
            <div className="w-10 h-px bg-white/25" />
            <p className="text-[12px] opacity-70 my-1">If feasible</p>
            <p className="text-[12px] opacity-70">or in-app time</p>
            <div className="w-10 h-px bg-white/25" />
          </div>

          <div className="w-[280px] border border-white/25 bg-white/10 p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 border border-white/25 flex items-center justify-center">
              <span className="text-[20px] font-light">F</span>
            </div>
            <p className="text-[22px] font-medium mb-1">Factorial</p>
            <p className="text-[14px] opacity-80 uppercase tracking-[0.2em] mb-3">Reconciliation</p>
            <div className="space-y-1.5 text-left">
              {["Planned shift", "Actual clock", "Approved leave", "Overtime rules"].map((item) => (
                <p key={item} className="text-[15px] opacity-65 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center px-2">
            <div className="w-10 h-px bg-white/25" />
            <p className="text-[12px] opacity-70 my-1">Approved</p>
            <p className="text-[12px] opacity-70">inputs only</p>
            <div className="w-10 h-px bg-white/25" />
          </div>

          <div className="w-[280px] border border-white/25 bg-white/10 p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 border border-white/25 flex items-center justify-center">
              <span className="text-[20px] font-light">ADP</span>
            </div>
            <p className="text-[22px] font-medium mb-1">Payroll</p>
            <p className="text-[14px] opacity-80 uppercase tracking-[0.2em] mb-3">Still ADP</p>
            <div className="space-y-1.5 text-left">
              {["Validated hours", "Flagged cut-off risk", "No pay calculation here", "December slip made visible"].map((item) => (
                <p key={item} className="text-[15px] opacity-65 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="border border-white/20 p-6">
            <h3 className="text-[20px] font-medium mb-4 flex items-center gap-2">
              <Wifi size={20} className="opacity-70" /> The path
            </h3>
            <div className="space-y-3">
              {[
                { step: "1", text: "The week is planned for non-crew teams. Crew stays in NAVBLUE." },
                { step: "2", text: "Clocks land from the existing device, or from time captured in Factorial." },
                { step: "3", text: "Leave and the plan explain absences before anyone investigates." },
                { step: "4", text: "Only mismatches and late claims go to the administrator." },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 border border-white/30 flex items-center justify-center text-[14px] font-medium opacity-60 shrink-0 mt-0.5">{s.step}</span>
                  <p className="text-[16px] opacity-70 leading-snug">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/20 p-6">
            <h3 className="text-[20px] font-medium mb-4 flex items-center gap-2">
              <Lock size={20} className="opacity-70" /> What we will not claim yet
            </h3>
            <div className="space-y-2.5">
              {[
                "A live device integration until IT confirms the clock can feed an API",
                "Biometric storage. This population uses swipe cards.",
                "Replacing the on-premise clock on day one",
                "Cabin crew time. That roster is a regulatory system.",
                "A pay calculation inside Factorial",
              ].map((item) => (
                <p key={item} className="text-[16px] opacity-70 flex items-start gap-2">
                  <Check size={14} className="opacity-60 shrink-0 mt-1" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div className="border border-white/20 p-6">
            <h3 className="text-[20px] font-medium mb-4 flex items-center gap-2">
              <Database size={20} className="opacity-70" /> Who acts
            </h3>
            <div className="space-y-3">
              {[
                { dir: "1", from: "Department admin", desc: "Opens the discrepancy only" },
                { dir: "2", from: "Talent Support", desc: "Second approval, on the exception" },
                { dir: "3", from: "Payroll", desc: "Takes the validated pack into ADP" },
              ].map((f) => (
                <div key={f.from} className="border border-white/15 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[20px] font-light opacity-60">{f.dir}</span>
                    <span className="text-[17px] font-medium opacity-80">{f.from}</span>
                  </div>
                  <p className="text-[15px] opacity-80">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "microsoft-partnership",
    title: "Microsoft and Factorial One",
    summary: "Mailboxes stay in Microsoft. Factorial One is the interface IT asked for.",
    icon: <Award size={24} />,
    gradient: "from-[hsl(210,70%,20%)] to-[hsl(260,50%,12%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>For Information Services</SectionLabel>
        <SlideTitle>One place to ask. Microsoft stays the identity.</SlideTitle>

        <div className="flex items-stretch gap-0 mt-4 mb-10">
          {[
            { year: "Today", icon: <Cloud size={20} />, title: "Microsoft estate", desc: "Mailboxes and access are provisioned by IT after a manual ticket." },
            { year: "Ask", icon: <Brain size={20} />, title: "One conversation", desc: "IT described a single place to request a job letter, leave, or an answer." },
            { year: "Phase 2", icon: <Rocket size={20} />, title: "Lifecycle events", desc: "Hire, role change, and exit open or close access. People still approve." },
            { year: "Guardrail", icon: <Lock size={20} />, title: "Human decision", desc: "Pay, access removal, and compensation do not auto-execute." },
          ].map((item, i) => (
            <div key={item.title} className="flex-1 border border-white/20 bg-white/[0.06] p-5 relative">
              <div className="flex items-center gap-2 mb-3">
                <span className="opacity-60">{item.icon}</span>
                <span className="text-[14px] opacity-70 uppercase tracking-[0.15em]">{item.year}</span>
              </div>
              <p className="text-[20px] font-medium mb-2 opacity-90">{item.title}</p>
              <p className="text-[15px] opacity-80 leading-snug">{item.desc}</p>
              {i < 3 && <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-5 h-5 border border-white/20 bg-[hsl(210,70%,20%)] flex items-center justify-center text-[12px] opacity-75">→</div>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-6 mb-8">
          {[
            { num: "PDQ", label: "Laptop patching stays", sub: "Not replaced in Phase 1" },
            { num: "IT", label: "Helpdesk stays the queue", sub: "Factorial opens the ticket context" },
            { num: "1", label: "Open onboarding task", sub: "The Phase 2 breadcrumb in the sandbox" },
            { num: "SLA", label: "Ownership and deadline", sub: "Outstanding tasks visible by team" },
          ].map((kpi) => (
            <div key={kpi.label} className="border border-white/15 p-5 text-center">
              <p className="text-[40px] font-light mb-1">{kpi.num}</p>
              <p className="text-[16px] opacity-70 font-medium">{kpi.label}</p>
              <p className="text-[14px] opacity-70 mt-1">{kpi.sub}</p>
            </div>
          ))}
        </div>

        <div className="border border-white/15 p-6 bg-white/[0.04]">
          <p className="text-[18px] opacity-70 leading-relaxed">
            Factorial One is the interaction layer on top of employee data: leave, a policy, a job letter, a workforce question. Unresolved requests still route to HR or IT with an owner. Security documentation for hosting goes to IT Security as a separate pack.
          </p>
        </div>
      </div>
    ),
  },

  {
    id: "microsoft-bc",
    title: "SAP",
    summary: "SAP remains the ledger. Factorial improves the workforce numbers that feed it.",
    icon: <Monitor size={24} />,
    gradient: "from-[hsl(220,60%,22%)] to-[hsl(220,50%,10%)]",
    bg: "neutral",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Finance</SectionLabel>
        <SlideTitle>SAP keeps the books</SlideTitle>

        <div className="grid grid-cols-[1fr_1fr] gap-16 mt-4">
          <div>
            <div className="flex items-center justify-center gap-0 mb-8">
              <div className="border border-foreground/20 bg-foreground/5 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1 opacity-90">Factorial</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">Workforce cost</p>
              </div>
              <div className="flex items-center px-3">
                <div className="w-10 h-px bg-foreground/25" />
                <span className="text-[14px] opacity-70">→</span>
                <div className="w-10 h-px bg-foreground/25" />
              </div>
              <div className="border border-foreground/20 bg-foreground/5 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1 opacity-90">Finance</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">Review</p>
              </div>
              <div className="flex items-center px-3">
                <div className="w-10 h-px bg-foreground/25" />
                <span className="text-[14px] opacity-70">→</span>
                <div className="w-10 h-px bg-foreground/25" />
              </div>
              <div className="border border-foreground/20 bg-foreground/5 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1 opacity-90">SAP</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">Ledger</p>
              </div>
            </div>

            <h3 className="text-[24px] font-normal mb-4 opacity-80">What can move later</h3>
            <div className="space-y-3">
              {[
                { dir: "→", label: "Headcount vs plan", desc: "Approved posts against people actually in seat" },
                { dir: "→", label: "Overtime vs budget", desc: "Visible before the pay run, by department" },
                { dir: "→", label: "Compensation scenarios", desc: "After performance, before ministerial approval" },
                { dir: "→", label: "IT cost per employee", desc: "Devices and licenses next to payroll cost" },
              ].map((f) => (
                <div key={f.label} className="border border-foreground/15 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[20px] font-light opacity-60">{f.dir}</span>
                    <span className="text-[18px] font-medium opacity-80">{f.label}</span>
                  </div>
                  <p className="text-[15px] opacity-80">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[24px] font-normal mb-4 opacity-80">Phase 3, not the December demo</h3>
            <div className="space-y-3 mb-6">
              {[
                "Confirm cost centers with Finance",
                "Map departments to those centers",
                "Agree which employer costs are in the view",
                "Validate the SAP interface with IT",
                "Keep procurement and aircraft cost in SAP",
              ].map((step, i) => (
                <div key={step} className="flex items-start gap-3 text-[18px] opacity-70">
                  <span className="w-7 h-7 border border-foreground/20 flex items-center justify-center shrink-0 text-[14px] opacity-60">{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <div className="border-2 border-foreground/20 bg-foreground/[0.04] p-5">
              <p className="text-[18px] font-medium opacity-90 mb-2">The point of the layer</p>
              <p className="text-[16px] opacity-60 leading-relaxed">
                SAP is not replaced. The diagnosis is that workforce cost is assembled by hand before it can reach SAP. Factorial is the place that assembly happens.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "microsoft-nav",
    title: "NAVBLUE / RIDO",
    summary: "Crew scheduling and certificates stay in the aviation system.",
    icon: <Server size={24} />,
    gradient: "from-[hsl(260,50%,22%)] to-[hsl(260,40%,10%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>What Factorial does not replace</SectionLabel>
        <SlideTitle>Crew and certificates stay put</SlideTitle>
        <SlideSubtitle>NAVBLUE / RIDO remains the regulatory source.</SlideSubtitle>

        <div className="grid grid-cols-[1fr_1fr] gap-16 mt-10">
          <div>
            <div className="flex items-center justify-center gap-0 mb-8">
              <div className="border border-white/25 bg-white/10 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1">NAVBLUE</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">Authoritative</p>
              </div>
              <div className="flex items-center px-3">
                <div className="w-10 h-px bg-white/25" />
                <span className="text-[14px] opacity-70">→</span>
                <div className="w-10 h-px bg-white/25" />
              </div>
              <div className="border border-white/25 bg-white/10 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1">Read only</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">If authorized</p>
              </div>
              <div className="flex items-center px-3">
                <div className="w-10 h-px bg-white/25" />
                <span className="text-[14px] opacity-70">→</span>
                <div className="w-10 h-px bg-white/25" />
              </div>
              <div className="border border-white/25 bg-white/10 px-6 py-5 text-center min-w-[180px]">
                <p className="text-[24px] font-medium mb-1">Factorial</p>
                <p className="text-[14px] opacity-75 uppercase tracking-[0.15em]">Admin view</p>
              </div>
            </div>

            <h3 className="text-[24px] font-normal mb-4 opacity-80">Stays in the aviation system</h3>
            <div className="space-y-3">
              {[
                "Crew pairing and rosters",
                "Regulatory certifications",
                "Flight Operations records",
                "The 13th cabin-crew payroll cycle",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 border border-white/15 p-4">
                  <Check size={20} className="opacity-60 shrink-0" />
                  <span className="text-[20px] opacity-80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[24px] font-normal mb-4 opacity-80">Useful only with permission</h3>
            <div className="space-y-3 mb-6">
              {[
                "Expiry dates for administrative follow-up",
                "A coordination view for HR and the department",
                "No second source of regulatory truth",
              ].map((req) => (
                <div key={req} className="flex items-start gap-3 text-[18px] opacity-70 border border-white/15 p-4">
                  <Server size={18} className="shrink-0 mt-0.5 opacity-75" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
            <div className="border border-white/15 p-5 bg-white/[0.04]">
              <p className="text-[16px] opacity-75">The December sandbox is ground and maintenance staff. Pilots and cabin crew are not loaded into it.</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "comparison",
    title: "Before and after",
    summary: "The overtime cycle, point by point.",
    icon: <Check size={24} />,
    gradient: "from-[hsl(160,50%,20%)] to-[hsl(160,40%,8%)]",
    bg: "light",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>Before and after</SectionLabel>
        <SlideTitle>The same cycle, fewer hands on every row</SlideTitle>
        <div className="border border-foreground/20 mt-6">
          <div className="grid grid-cols-[1fr_1fr_1fr] text-[22px]">
            <div className="px-10 py-6 border-b border-foreground/20 font-medium opacity-60">Step</div>
            <div className="px-10 py-6 border-b border-foreground/20 font-medium opacity-60 text-center">Today</div>
            <div className="px-10 py-6 border-b border-foreground/20 font-medium opacity-60 text-center">With Factorial</div>
            {[
              { c: "Roster", s: "Excel and email", f: "Shared schedule, non-crew" },
              { c: "Clock", s: "Swipe report, pulled by hand", f: "Next to the planned shift" },
              { c: "Leave", s: "Checked separately in ADP", f: "Explains the absence" },
              { c: "Overtime", s: "Every claim reconciled", f: "Exceptions only" },
              { c: "Approval", s: "Admin, then Talent Support, on all rows", f: "Same owners, short queue" },
              { c: "Payroll", s: "Rebuilt file into ADP", f: "Validated inputs into ADP" },
              { c: "December", s: "Late hours slip a month", f: "Cut-off risk is flagged early" },
            ].map((row, i) => (
              <Fragment key={row.c}>
                <div className={`px-10 py-5 flex items-center text-[20px] ${i < 6 ? "border-b border-foreground/10" : ""}`}>
                  {row.c}
                </div>
                <div className={`px-10 py-5 flex items-center justify-center gap-3 opacity-70 ${i < 6 ? "border-b border-foreground/10" : ""}`}>
                  <X size={20} className="opacity-60 shrink-0" />
                  <span className="text-[20px]">{row.s}</span>
                </div>
                <div className={`px-10 py-5 flex items-center justify-center gap-3 ${i < 6 ? "border-b border-foreground/10" : ""}`}>
                  <Check size={20} className="opacity-80 shrink-0" />
                  <span className="text-[20px]">{row.f}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "tech-architecture",
    title: "Security and hosting",
    summary: "For IT Security. Product controls from the Factorial architecture brief.",
    icon: <Cloud size={24} />,
    gradient: "from-[hsl(210,50%,18%)] to-[hsl(210,40%,8%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>For IT Security</SectionLabel>
        <SlideTitle>Hosting, isolation, and the pack we still owe you</SlideTitle>

        <div className="grid grid-cols-2 gap-10 mt-4">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Server size={24} className="opacity-70" />
              <h3 className="text-[26px] font-medium">Product shape</h3>
            </div>
            <div className="border border-white/20 p-7 space-y-3 mb-6">
              {[
                { label: "Application", value: "Factorial cloud" },
                { label: "Access", value: "Role-based permissions" },
                { label: "Mobile", value: "Employee and manager apps" },
                { label: "API", value: "For agreed integrations only" },
                { label: "Your systems", value: "ADP, SAP, NAVBLUE, Microsoft" },
              ].map((r) => (
                <div key={r.label} className="flex justify-between text-[20px]">
                  <span className="opacity-60">{r.label}</span>
                  <span className="font-medium text-right">{r.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <Database size={24} className="opacity-70" />
              <h3 className="text-[26px] font-medium">Tenant isolation</h3>
            </div>
            <div className="border border-white/20 p-7 space-y-2">
              {[
                "Caribbean Airlines data stays in its own tenant",
                "Sandbox data is demo data, not production HR",
                "No crew certificates loaded into the sandbox",
                "API tokens stay out of this public site",
              ].map((item) => (
                <p key={item} className="text-[19px] opacity-70 flex items-center gap-3">
                  <Check size={16} className="opacity-60 shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-5">
              <Cloud size={24} className="opacity-70" />
              <h3 className="text-[26px] font-medium">Controls to confirm in the security pack</h3>
            </div>
            <div className="border border-white/20 p-7 space-y-3 mb-6">
              {[
                { label: "Region", value: "EU hosting, confirm for this deal" },
                { label: "Encryption", value: "TLS in transit, AES-256 at rest" },
                { label: "Assurance", value: "SOC 2 and ISO 27001 reports" },
                { label: "Privacy", value: "DPA and retention, with IT Security" },
                { label: "Identity", value: "Microsoft access model, Phase 2" },
              ].map((r) => (
                <div key={r.label} className="flex justify-between text-[20px] gap-6">
                  <span className="opacity-60">{r.label}</span>
                  <span className="font-medium text-right">{r.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <Shield size={24} className="opacity-70" />
              <h3 className="text-[26px] font-medium">Next document</h3>
            </div>
            <div className="border border-white/20 p-7">
              <p className="text-[19px] opacity-70 leading-relaxed">
                The diagnosis already lists the follow-up: security and data-hosting documentation for IT Security, plus an integration review before any production connection. This page is the commercial frame, not that pack.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "tech-ai",
    title: "Factorial One",
    summary: "The conversational layer IT described, with approval still human.",
    icon: <Brain size={24} />,
    gradient: "from-[hsl(280,50%,20%)] to-[hsl(280,40%,8%)]",
    bg: "neutral",
    content: (
      <div className="flex flex-col justify-center h-full px-[120px]">
        <SectionLabel>For Information Services</SectionLabel>
        <SlideTitle>AI on the employee record, not beside it</SlideTitle>

        <div className="grid grid-cols-3 gap-8 mt-4">
          <div className="border border-white/20 p-8">
            <div className="flex items-center gap-3 mb-5">
              <Brain size={24} className="opacity-70" />
              <h3 className="text-[24px] font-medium">What employees ask</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: "Leave", value: "Request and balance" },
                { label: "Letters", value: "Job letter from the record" },
                { label: "Policy", value: "The document that applies" },
                { label: "IT", value: "A known fix before a ticket" },
                { label: "Managers", value: "Hours, absence, coverage" },
                { label: "Limit", value: "Permission-aware answers" },
              ].map((r) => (
                <div key={r.label} className="flex justify-between text-[19px] gap-4">
                  <span className="opacity-80">{r.label}</span>
                  <span className="font-medium text-right">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/20 p-8">
            <div className="flex items-center gap-3 mb-5">
              <Lock size={24} className="opacity-70" />
              <h3 className="text-[24px] font-medium">What stays a decision</h3>
            </div>
            <div className="space-y-3 mb-6">
              {[
                "Hiring the candidate",
                "Approving overtime",
                "Changing pay",
                "Removing access",
                "Anything that hits ADP or SAP",
              ].map((item) => (
                <p key={item} className="text-[18px] opacity-70 flex items-start gap-3">
                  <Check size={16} className="opacity-60 shrink-0 mt-1" /> {item}
                </p>
              ))}
            </div>
            <div className="border-t border-white/15 pt-4">
              <p className="text-[18px] opacity-70">IT asked for fewer repetitive requests. The model is self-service first, then a routed ticket with an SLA.</p>
            </div>
          </div>

          <div className="border border-white/20 p-8">
            <div className="flex items-center gap-3 mb-5">
              <Cpu size={24} className="opacity-70" />
              <h3 className="text-[24px] font-medium">Phasing</h3>
            </div>
            <div className="space-y-3">
              {[
                { phase: "1", text: "Hours, exceptions, payroll inputs" },
                { phase: "2", text: "Hiring, onboarding, documents, IT tasks" },
                { phase: "3", text: "Performance, pay review, headcount, cost" },
              ].map((item) => (
                <div key={item.phase} className="border border-white/15 p-4">
                  <p className="text-[16px] opacity-60 mb-1">Phase {item.phase}</p>
                  <p className="text-[18px] opacity-80">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/15 mt-4 pt-4">
              <p className="text-[17px] opacity-70">2027 is the implementation year named in the next steps. December is the proof of Phase 1.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-8 text-center">
          <div className="border border-white/15 p-4">
            <p className="text-[18px] opacity-80">Session</p>
            <p className="text-[20px] font-medium opacity-80">10 Dec, 12:00 Trinidad</p>
          </div>
          <div className="border border-white/15 p-4">
            <p className="text-[18px] opacity-80">Security pack</p>
            <p className="text-[20px] font-medium opacity-80">Separate, for IT Security</p>
          </div>
          <div className="border border-white/15 p-4">
            <p className="text-[18px] opacity-80">Contact</p>
            <p className="text-[20px] font-medium opacity-80">{d.emailVendedor}</p>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "video",
    title: "Close",
    summary: "The product, then the decision still in front of the room.",
    icon: <Video size={24} />,
    gradient: "from-[hsl(347,100%,25%)] to-[hsl(347,80%,12%)]",
    bg: "dark",
    content: (
      <div className="flex flex-col justify-center items-center h-full px-[120px] text-center">
        <SectionLabel>See the product</SectionLabel>
        <SlideTitle>Then we walk your week</SlideTitle>
        <div className="w-[960px] h-[540px] mt-8">
          <iframe
            width="960"
            height="540"
            src={`https://www.youtube.com/embed/${d.closingVideoId}?start=26`}
            title="Factorial product film"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-2 border-white/20"
          />
        </div>
      </div>
    ),
  },
];
