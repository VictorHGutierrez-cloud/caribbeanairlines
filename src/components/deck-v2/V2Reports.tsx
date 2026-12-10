import reportRotatividade from "@/assets/reports/report-rotatividade.png";
import reportDesempenho from "@/assets/reports/report-desempenho.png";
import reportAusencias from "@/assets/reports/report-ausencias.png";
import reportFuncionarios from "@/assets/reports/report-funcionarios.png";
import reportFolha from "@/assets/reports/report-folha.png";
import { v2 } from "./tokens";

const REPORTS = [
  { src: reportRotatividade, title: "Turnover", tag: "Exceptions" },
  { src: reportDesempenho, title: "Performance", tag: "Managers" },
  { src: reportAusencias, title: "Absences", tag: "Coverage" },
  { src: reportFuncionarios, title: "Headcount", tag: "Finance" },
  { src: reportFolha, title: "Payroll inputs", tag: "ADP pack" },
];

export function V2Reports() {
  return (
    <div className="grid grid-cols-5 gap-4 mt-6">
      {REPORTS.map((r) => (
        <figure key={r.title} className="min-w-0" style={{ border: `1px solid ${v2.line}` }}>
          <div className="aspect-[4/3] overflow-hidden bg-white">
            <img src={r.src} alt="" className="w-full h-full object-cover object-top opacity-95" />
          </div>
          <figcaption className="px-3 py-3">
            <p className="text-[11px] uppercase tracking-[0.2em] font-medium" style={{ color: v2.coral }}>
              {r.tag}
            </p>
            <p className="v2-serif text-[18px] leading-tight mt-1" style={{ color: v2.ink }}>
              {r.title}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}