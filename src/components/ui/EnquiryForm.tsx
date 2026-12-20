"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  MessageSquare,
} from "lucide-react";
import {
  enquirySchema,
  SERVICE_OPTIONS,
  type EnquiryFormValues,
} from "@/lib/validations";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function EnquiryForm() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
    whatsappFallbackUrl?: string;
  }>({ type: "idle" });

  const formStartedRef = useRef(false);
  const loadedAtRef = useRef<number>(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      companyName: "",
      email: "",
      phone: "",
      serviceRequired: "Automobile Components",
      requirementDescription: "",
      website: "",
    },
  });

  const handleFirstInteraction = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      loadedAtRef.current = Date.now();
      trackEvent("form_start", { form_name: "machining_enquiry" });
    }
  };

  const submitEnquiry = async (values: EnquiryFormValues) => {
    setSubmitState({ type: "idle" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formLoadedAt: loadedAtRef.current || Date.now() - 3000,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({
          type: "error",
          message:
            data.error ||
            "Unable to submit your enquiry right now. Please call us or contact us on WhatsApp.",
        });
        return;
      }

      trackEvent("form_submit_success", {
        service_required: values.serviceRequired,
      });

      const whatsappMessage = encodeURIComponent(
        `Hello QUASAR AUTOMATION, I submitted an enquiry on your website.\nName: ${values.name}\nCompany: ${values.companyName}\nService: ${values.serviceRequired}\nRequirement: ${values.requirementDescription}`
      );

      setSubmitState({
        type: "success",
        message:
          data.message ||
          "Thank you. Your machining enquiry has been received by our engineering team.",
        whatsappFallbackUrl: `https://wa.me/${siteConfig.business.phones[0].whatsapp}?text=${whatsappMessage}`,
      });
      reset();
      formStartedRef.current = false;
      loadedAtRef.current = Date.now();
    } catch {
      setSubmitState({
        type: "error",
        message:
          "Network error while sending your enquiry. Please try again or reach us directly via phone or WhatsApp.",
      });
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-[#102C3A]/15 bg-[#F5F8F6] px-4 py-3 text-sm text-[#071923] placeholder:text-[#102C3A]/45 transition focus:border-[#16865F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16865F]/20";

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(submitEnquiry)(e);
      }}
      onFocus={handleFirstInteraction}
      noValidate
      className="space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
          >
            {t.contact.form.name} <span className="text-[#16865F]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            placeholder={t.contact.form.namePlaceholder}
            className={inputBase}
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
          >
            {t.contact.form.company} <span className="text-[#16865F]">*</span>
          </label>
          <input
            id="enquiry-company"
            type="text"
            placeholder={t.contact.form.companyPlaceholder}
            className={inputBase}
            aria-invalid={Boolean(errors.companyName)}
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.companyName.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
          >
            {t.contact.form.email} <span className="text-[#16865F]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            placeholder={t.contact.form.emailPlaceholder}
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
          >
            {t.contact.form.phone} <span className="text-[#16865F]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            placeholder={t.contact.form.phonePlaceholder}
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-service"
          className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
        >
          {t.contact.form.service} <span className="text-[#16865F]">*</span>
        </label>
        <select
          id="enquiry-service"
          className={inputBase}
          aria-invalid={Boolean(errors.serviceRequired)}
          {...register("serviceRequired")}
        >
          {SERVICE_OPTIONS.map((option, idx) => (
            <option key={option} value={option}>
              {t.services.items[idx]?.title ?? option}
            </option>
          ))}
        </select>
        {errors.serviceRequired && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.serviceRequired.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="enquiry-description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#102C3A]"
        >
          {t.contact.form.description} <span className="text-[#16865F]">*</span>
        </label>
        <textarea
          id="enquiry-description"
          rows={4}
          placeholder={t.contact.form.descriptionPlaceholder}
          className={inputBase}
          aria-invalid={Boolean(errors.requirementDescription)}
          {...register("requirementDescription")}
        />
        {errors.requirementDescription && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.requirementDescription.message}
          </p>
        )}
      </div>

      {submitState.type === "success" && (
        <div
          role="status"
          className="rounded-xl border border-[#16865F]/30 bg-[#16865F]/10 p-4 text-sm text-[#071923]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16865F]" />
            <div className="space-y-2">
              <p className="font-medium">{submitState.message}</p>
              {submitState.whatsappFallbackUrl && (
                <a
                  href={submitState.whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("click_whatsapp", { source: "enquiry_followup" })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16865F] underline underline-offset-4 hover:text-[#102C3A]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{t.contact.form.whatsappFollowup}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {submitState.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{submitState.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t.contact.form.submitting}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>{t.contact.form.submit}</span>
            </>
          )}
        </Button>

        <p className="text-xs text-[#102C3A]/65">
          {t.contact.form.orCall}{" "}
          <a
            href={siteConfig.business.phones[0].href}
            onClick={() => trackEvent("click_call", { source: "form_footer" })}
            className="font-semibold text-[#16865F] hover:underline"
          >
            {siteConfig.business.phones[0].display}
          </a>
        </p>
      </div>
    </form>
  );
}
