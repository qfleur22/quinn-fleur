export interface CalendlyWidgetApi {
  initInlineWidgets: () => void
}

declare global {
  interface Window {
    Calendly?: CalendlyWidgetApi
  }
}

export {}

