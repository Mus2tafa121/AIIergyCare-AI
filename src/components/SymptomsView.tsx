import { AlertCircle, AlertTriangle, ArrowRight, Info, ShieldAlert } from "lucide-react";
import {
  ALLERGY_VS_INTOLERANCE,
  SYMPTOM_TIERS,
  UI_COPY,
} from "../data/allergyData";
import type { Language } from "../shared/safety";

interface SymptomsViewProps {
  language: Language;
  onAskQuestion: (prompt: string) => void;
  onOpenEmergency: () => void;
}

export function SymptomsView({
  language,
  onAskQuestion,
  onOpenEmergency,
}: SymptomsViewProps) {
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
            {isAr ? "FARE · WHO · تصنيف الأعراض السريري" : "FARE · WHO · Clinical Symptom Tiers"}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight text-balance">
            {isAr
              ? "أعراض حساسية الطعام وعلامات الصدمة التحسسية"
              : "Recognizing Food Allergy Symptoms & Anaphylaxis"}
          </h1>
          <p className="text-[15px] leading-relaxed text-[#334E68]">
            {isAr
              ? "تتراوح التفاعلات التحسسية بين أعراض جلدية أو هضمية خفيفة وصولًا إلى التأق الذي يهدد الحياة. التعرّف المبكر ينقذ الأرواح."
              : "Allergic reactions can range from localized mild symptoms to rapid, life-threatening anaphylaxis. Early recognition and prompt treatment save lives."}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start lg:self-auto"
        >
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.openActionPlan}</span>
        </button>
      </div>

      {/* 3-Column Symptom Severity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {SYMPTOM_TIERS.map((tier) => {
          const isSevere = tier.level === "severe";
          const isModerate = tier.level === "moderate";

          const cardStyle = isSevere
            ? "bg-[#FEF2F2] border-[#FCA5A5]"
            : isModerate
              ? "bg-[#EFF6FF] border-[#93C5FD]"
              : "bg-white border-[#DCE8F6]";

          const labelColor = isSevere
            ? "text-[#991B1B]"
            : isModerate
              ? "text-[#1D4ED8]"
              : "text-[#0B2545]";

          const IconComponent = isSevere
            ? AlertTriangle
            : isModerate
              ? AlertCircle
              : Info;

          return (
            <article
              key={tier.level}
              className={`flex flex-col justify-between p-6 rounded-xl border ${cardStyle}`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <IconComponent className={`w-4 h-4 shrink-0 ${labelColor}`} aria-hidden="true" />
                  <span className={`text-xs font-semibold tracking-wide ${labelColor}`}>
                    {tier.badgeText[language]}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#0B2545]">
                    {tier.label[language]}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#334E68] mt-1.5">
                    {tier.summary[language]}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-black/10 text-sm text-[#1E3A5F] list-disc ps-5">
                  {tier.signs[language].map((sign, i) => (
                    <li key={i} className="leading-relaxed">
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-black/10">
                <p className="text-xs font-semibold text-[#0B2545]">
                  {isAr ? "الإجراء الموصى به" : "Recommended Action"}
                </p>
                <p className="text-sm leading-relaxed text-[#1E3A5F] mt-1">
                  {tier.action[language]}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Food Allergy vs Food Intolerance Table */}
      <div className="space-y-4 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0B2545]">
              {copy.allergyVsIntoleranceTitle}
            </h2>
            <p className="text-sm text-[#4A6583] mt-1">
              {copy.allergyVsIntoleranceSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onAskQuestion(
                isAr
                  ? "اشرح لي بمثال عملي الفرق بين حساسية الحليب وعدم تحمل اللاكتوز."
                  : "Can you explain with a practical example the difference between cow's milk allergy and lactose intolerance?"
              )
            }
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#0B2545] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.askAssistant}</span>
            <ArrowRight
              className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#DCE8F6] bg-white">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-[#F0F7FF] border-b border-[#DCE8F6]">
                <th className="py-3.5 px-4 text-xs font-semibold text-[#0B2545] text-start">
                  {isAr ? "المعيار" : "Clinical Factor"}
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold text-[#0B2545] text-start">
                  {isAr ? "حساسية الطعام (مناعية)" : "Food Allergy (Immune)"}
                </th>
                <th className="py-3.5 px-4 text-xs font-semibold text-[#0B2545] text-start">
                  {isAr ? "عدم تحمل الطعام (هضمي)" : "Food Intolerance (Digestive)"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {ALLERGY_VS_INTOLERANCE.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8FBFF] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#0B2545] align-top">
                    {row.aspect[language]}
                  </td>
                  <td className="py-3.5 px-4 text-[#1E3A5F] leading-relaxed align-top">
                    {row.allergy[language]}
                  </td>
                  <td className="py-3.5 px-4 text-[#334E68] leading-relaxed align-top">
                    {row.intolerance[language]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
