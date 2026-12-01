import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import {
  LABEL_EXAMPLES,
  PREVENTION_CHECKLIST,
  UI_COPY,
} from "../data/allergyData";
import type { Language } from "../shared/safety";

interface PreventionViewProps {
  language: Language;
  onAskQuestion: (prompt: string) => void;
}

export function PreventionView({ language, onAskQuestion }: PreventionViewProps) {
  const copy = UI_COPY[language];
  const isAr = language === "ar";

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DCE8F6]">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#1D4ED8]">
            {isAr
              ? "FDA · FARE · قراءة الملصقات والوقاية"
              : "FDA · FARE · Label Reading & Prevention"}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight text-balance">
            {isAr
              ? "دليل قراءة ملصقات الطعام ومنع التعرض العرضي"
              : "How to Read Food Labels & Prevent Accidental Exposure"}
          </h1>
          <p className="text-[15px] leading-relaxed text-[#334E68]">
            {isAr
              ? "الوقاية الدقيقة تعتمد على فحص قائمة المكونات في كل مرة وتجنب التلوث المتبادل في المطبخ وخارج المنزل."
              : "Effective prevention relies on reading ingredient declarations every single time and eliminating cross-contact in kitchens and restaurants."}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskQuestion(
              isAr
                ? "ما الفرق بين عبارة 'يحتوي على' وعبارة 'قد يحتوي على' على ملصقات الطعام؟"
                : "What is the difference between a 'Contains:' statement and a 'May contain' advisory label?"
            )
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0B2545] border border-[#BFDBFE] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start lg:self-auto"
        >
          <span>{copy.askAssistant}</span>
          <ArrowRight
            className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Label Reading Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {LABEL_EXAMPLES.map((example) => (
          <article
            key={example.id}
            className="flex flex-col justify-between p-6 rounded-xl bg-white border border-[#DCE8F6] space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1D4ED8]">
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{example.rule[language]}</span>
              </div>
              <h2 className="text-lg font-bold text-[#0B2545]">
                {example.title[language]}
              </h2>
              <p className="text-sm leading-relaxed text-[#334E68]">
                {example.explanation[language]}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#F0F7FF] border border-[#BFDBFE] space-y-1.5">
              {example.sampleLines[language].map((line, idx) => (
                <p
                  key={idx}
                  className="text-xs leading-relaxed font-medium text-[#0B2545]"
                >
                  {line}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Cross-Contact Checklists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {PREVENTION_CHECKLIST.map((group) => (
          <article
            key={group.id}
            className="p-6 rounded-xl bg-[#F8FBFF] border border-[#DCE8F6] space-y-4"
          >
            <h2 className="text-lg font-bold text-[#0B2545]">
              {group.title[language]}
            </h2>
            <ul className="space-y-3">
              {group.items[language].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#1E3A5F]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
