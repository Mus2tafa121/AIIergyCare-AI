import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BIG_NINE_ALLERGENS, UI_COPY } from "../data/allergyData";
import type { Language } from "../shared/safety";

interface AllergensViewProps {
  language: Language;
  onAskQuestion: (prompt: string) => void;
}

export function AllergensView({ language, onAskQuestion }: AllergensViewProps) {
  const [query, setQuery] = useState("");
  const copy = UI_COPY[language];
  const isAr = language === "ar";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BIG_NINE_ALLERGENS;
    return BIG_NINE_ALLERGENS.filter((item) => {
      const hay = [
        item.name[language],
        item.category[language],
        item.summary[language],
        ...item.hiddenNames[language],
        ...item.commonFoods[language],
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, language]);

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DCE8F6]">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#1D4ED8]">
            {isAr ? "FDA · WHO · مسببات الحساسية المعتمدة" : "FDA · WHO · Major Food Allergens"}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight text-balance">
            {isAr
              ? "مسببات حساسية الطعام التسعة الرئيسية"
              : "The 9 Major Food Allergens"}
          </h1>
          <p className="text-[15px] leading-relaxed text-[#334E68]">
            {isAr
              ? "تمثل هذه الأغذية التسعة الغالبية العظمى من تفاعلات حساسية الطعام الحادة عالميًا، ويجب التصريح عنها بوضوح على ملصقات الأطعمة المعبأة."
              : "These nine foods account for the vast majority of serious food allergy reactions and require clear plain-language labeling on packaged foods."}
          </p>
        </div>

        <div className="w-full lg:w-80">
          <label htmlFor="allergen-search" className="sr-only">
            {copy.searchAllergens}
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#4A6583] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="allergen-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchAllergens}
              className="w-full min-h-[44px] ps-10 pe-4 py-2 text-sm text-[#0B2545] placeholder:text-[#64748B] bg-[#F8FBFF] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center rounded-xl border border-[#DCE8F6] bg-[#F8FBFF]">
          <p className="text-sm text-[#4A6583]">{copy.noAllergensFound}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-5 rounded-xl bg-white border border-[#DCE8F6] hover:border-[#93C5FD] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-lg font-bold text-[#0B2545]">
                    {item.name[language]}
                  </h2>
                  <span className="font-mono-tabular text-xs text-[#4A6583] shrink-0">
                    {String(idx + 1).padStart(2, "0")} · {item.category[language]}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#334E68]">
                  {item.summary[language]}
                </p>

                <div className="pt-2 border-t border-[#EFF6FF] space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">
                      {copy.hiddenIngredientsLabel}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4A6583] mt-0.5">
                      {item.hiddenNames[language].join(isAr ? "، " : " · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">
                      {copy.commonSourcesLabel}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4A6583] mt-0.5">
                      {item.commonFoods[language].join(isAr ? "، " : " · ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#EFF6FF]">
                <button
                  type="button"
                  onClick={() => onAskQuestion(item.sampleQuestion[language])}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#0B2545] transition-colors cursor-pointer"
                >
                  <span>{copy.askAssistant}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
