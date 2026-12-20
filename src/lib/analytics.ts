export type GaEventName =
  | "click_call"
  | "click_whatsapp"
  | "click_email"
  | "form_start"
  | "form_submit_success"
  | "download_company_profile"
  | "machinery_image_view";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: GaEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
