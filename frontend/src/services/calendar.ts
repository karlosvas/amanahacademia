import { Theme, type Class } from "@/enums/enums";
import type { PricingApiResponse } from "@/types/types";
import { getPricingByCountry } from "@/utils/auth";
import { log } from "./logger";
import { themeColor } from "@/utils/theme-colors";

function calThemeVars(theme: Theme): Record<string, string> {
  return {
    "cal-brand": themeColor("salmon", theme),
    "cal-bg": themeColor("background", theme),
    "cal-bg-muted": themeColor("card", theme),
    "cal-text": themeColor("black", theme),
    "cal-text-emphasis": themeColor("red", theme),
    "cal-text-subtle": themeColor("muted", theme),
    "cal-border": themeColor("light-brown", theme),
    "cal-bg-success": themeColor("success", theme),
    "cal-bg-error": themeColor("error", theme),
  };
}

/**
 * Inicializa y configura el calendario embebido de Cal.com para el namespace dado.
 * @param namespaceId - Identificador único del calendario (namespace)
 * @returns true si se inicializa correctamente, false si requiere autenticación
 */
export function initCalendar(namespaceId: Class): boolean {
  const CAL_EMBED_SCRIPT_URL = "https://app.cal.com/embed/embed.js";
  const CAL_INIT_COMMAND = "init";
  const CAL_ORIGIN = "https://app.cal.com";

  // Embebe el script de Cal.com si no está cargado
  (function (globalglobalThis, embedScriptUrl, initCommandName) {
    const documentReference = globalglobalThis.document;

    // Función auxiliar para encolar comandos en la API de Cal
    const enqueueCommand = function (calendarApi: any, commandArguments: any) {
      calendarApi.q.push(commandArguments);
    };

    // Inicializa el objeto Cal en el contexto global si no existe
    globalglobalThis.Cal =
      globalglobalThis.Cal ||
      function () {
        const calInstance = globalglobalThis.Cal;
        const functionArguments = arguments;

        // Primera carga: inicializa estructuras y carga el script
        if (!calInstance.loaded) {
          calInstance.ns = {}; // Namespaces para múltiples calendarios
          calInstance.q = calInstance.q || []; // Cola de comandos

          // Carga dinámica del script de Cal.com
          const scriptElement = documentReference.createElement("script");
          scriptElement.src = embedScriptUrl;
          documentReference.head.appendChild(scriptElement);

          calInstance.loaded = true;
        }

        // Manejo del comando de inicialización
        if (functionArguments[0] === initCommandName) {
          // Crea una API proxy para el namespace
          const namespaceApi: any = function () {
            enqueueCommand(namespaceApi, arguments);
          };

          const calendarNamespace = functionArguments[1];
          namespaceApi.q = namespaceApi.q || [];

          // Si es un namespace válido, lo registra
          if (typeof calendarNamespace === "string") {
            calInstance.ns[calendarNamespace] =
              calInstance.ns[calendarNamespace] || namespaceApi;
            enqueueCommand(
              calInstance.ns[calendarNamespace],
              functionArguments,
            );
            enqueueCommand(calInstance, ["initNamespace", calendarNamespace]);
          } else {
            enqueueCommand(calInstance, functionArguments);
          }
          return;
        }

        // Encola cualquier otro comando
        enqueueCommand(calInstance, functionArguments);
      };
  })(globalThis, CAL_EMBED_SCRIPT_URL, CAL_INIT_COMMAND);

  // Inicializa el calendario para el namespace específico
  globalThis.Cal(CAL_INIT_COMMAND, `${namespaceId}`, { origin: CAL_ORIGIN });

  // Configura la UI del calendario embebido con temas personalizados
  globalThis.Cal.ns[`${namespaceId}`]("ui", {
    cssVarsPerTheme: {
      light: calThemeVars(Theme.LIGHT),
      dark: calThemeVars(Theme.DARK),
    },
  });

  return true;
}

// Actualizar en el frontend los precios
export async function updatePricing() {
  try {
    const pricingData: PricingApiResponse = await getPricingByCountry();

    document.querySelectorAll("[card-pricing-tier]").forEach((card) => {
      const tier: string | null = card.getAttribute("card-pricing-tier");
      const symbolElement: NodeListOf<HTMLElement> =
        card.querySelectorAll(".currency-symbol");
      const amountElement: NodeListOf<HTMLElement> =
        card.querySelectorAll(".price-amount");

      if (!tier) {
        log.error("Did not find card-pricing-tier attribute");
        return;
      }

      let tierPrice: number = getPrice(tier, pricingData);

      if (symbolElement && symbolElement.length > 0)
        symbolElement.forEach((el) => (el.textContent = pricingData.symbol));
      if (amountElement)
        amountElement.forEach((el) => (el.textContent = tierPrice.toString()));
    });
  } catch (error) {
    log.error("Error loading pricing:", error);
  }
}

// Obtener el precio según el tier
export function getPrice(
  tier: string,
  pricingData: PricingApiResponse,
): number {
  switch (tier) {
    case "standard-class":
      return pricingData.prices.individual_standard;
    case "conversation-class":
      return pricingData.prices.individual_conversation;
    case "group-class":
      return pricingData.prices.group;
    default:
      return pricingData.prices.individual_standard;
  }
}
