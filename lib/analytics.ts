// Sends custom events to Google Tag Manager's dataLayer.
// In GTM each event needs a "Custom Event" trigger + a GA4 Event tag to reach Analytics
// (see the setup notes). Consent Mode applies: without consent GA4 gets cookieless pings.
//
// Events (names agreed with Kietel; GTM trigger "Eventos web Kietel" must list them all):
//   generate_lead      form accepted by the server ("¡Solicitud recibida!")  → GA4 key event
//                      params: service (chosen from the dropdown). GA4 adds page_location itself.
//   form_start         first interaction with the contact form (once per page view)
//   form_error         validation or server error (error_type: validation | server, error_field)
//   click_diagnostico  "Solicitar diagnóstico" / analysis buttons that lead to /contacto
//   click_servicios    any link to /servicios or a service page (service: slug or "todos")
//   click_email        mailto: links          click_telefono  tel: links
//   click_linkedin     links to Kietel's LinkedIn
//   Shared params: cta_text (link text), cta_location (header | content | footer).
// Never send names, emails, phones or free text typed by the visitor.

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
