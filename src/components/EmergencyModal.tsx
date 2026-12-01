import { AlertTriangle, PhoneCall, X } from "lucide-react";
import { useEffect } from "react";
import { EMERGENCY_STEPS } from "../data/allergyData";
import type { Language } from "../shared/safety";

interface EmergencyModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export function EmergencyModal({ isOpen, language, onClose }: EmergencyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isAr = language === "ar";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-[#CBD5E1] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#FECACA] bg-[#FEF2F2]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#DC2626] text-white flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#991B1B]">
                {isAr
                  ? "حالة طوارئ طبية · WHO و FARE"
                  : "MEDICAL EMERGENCY PROTOCOL · WHO & FARE"}
              </p>
              <h2
                id="emergency-modal-title"
                className="text-lg sm:text-xl font-bold text-[#0B2545] mt-0.5"
              >
                {isAr
                  ? "خطة التصرف الفوري عند الاشتباه بالصدمة التحسسية"
                  : "Anaphylaxis Emergency Action Plan"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? "إغلاق" : "Close emergency guide"}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#4A6583] hover:text-[#0B2545] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#0B2545]">
              {isAr
                ? "لا تؤخر طلب الإسعاف أو استخدام الإبينفرين لمواصلة الدردشة. إذا ظهرت صعوبة في التنفس أو تورم في الحلق أو اللسان أو دوخة شديدة، بادر بالتصرف فورًا."
                : "Never delay emergency medical treatment to continue chatting. If trouble breathing, throat/tongue swelling, or severe dizziness occurs, act immediately."}
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
            {EMERGENCY_STEPS.map((item) => (
              <div key={item.step} className="p-4 flex items-start gap-4">
                <span className="font-mono-tabular text-sm font-semibold text-[#1D4ED8] bg-[#EFF6FF] px-2.5 py-1 rounded-md shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#0B2545]">
                    {item.title[language]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#334E68] mt-1">
                    {item.detail[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
            <p className="text-xs text-[#4A6583]">
              {isAr
                ? "استخدم دائمًا حقنة الإبينفرين الموصوفة وفق إرشادات طبيبك وخطتك الطبية المكتوبة."
                : "Always administer prescribed epinephrine according to your physician's written Emergency Action Plan."}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[42px] rounded-lg bg-[#0B2545] hover:bg-[#133863] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {isAr ? "إغلاق الدليل" : "Close Guide"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
