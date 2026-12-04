import type { FrontendErrorCode } from "@/enums/enums";
import type { FirebaseApp } from "firebase/app";

// Tipos para las librerías externas
interface TurnstileAPI {
  render: (container: string | HTMLElement, options: any) => void;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
  execute: (container: Element, options: any) => void;
}

type StripeStatic = (publicKey: string) => any;

declare global {
  var turnstile: TurnstileAPI | undefined;
  var JustValidate: any; // Mantén any si no quieres tipar
  var handlePaymentSubmission: () => Promise<void>;
  var Cal: any;
  var api: any;
  var Stripe: StripeStatic;
  var dataLayer: any[];
  var setTheme: ((value: string) => void) | undefined;
  var gtag: ((...args: any[]) => void) | undefined;
  var firebaseCache: FirebaseApp | undefined;
  var commentModals: Record<string, any>;
}

// I18n traducciones
export interface I18nTranslations {
  header: HeaderI18n;
  main: MainI18n;
  footer: FooterI18n;
  security: SecurityHallOfFameI18n;
  info: InfoI18n;
}

// Seccion del header
export type HeaderI18n = {
  about_us: string;
  articles: string;
  pricing: string;
  courses: string;
  comments: string;
  contact: string;
  identification: {
    button: {
      login: string;
      logout: string;
    };
    modal: ModalI18n;
  };
};

export type ModalI18n = {
  login: {
    title: string;
    subtitle: string;
    button: string;
    email: string;
    password: string;
    toggleModal: string;
    forgot_password: string;
    validation: {
      email_required: string;
      email_invalid: string;
      password_required: string;
      password_min: string;
    };
  };
  register: {
    title: string;
    subtitle: string;
    info: string[];
    button: string;
    toggleModal: string;
    validation: {
      name_required: string;
      privacy_required: string;
      terms_required: string;
    };
  };
  reset_password: {
    title: string;
    subtitle: string;
    button: string;
    success: string;
    back_to_login: string;
  };
  utils: {
    loading: string;
    labels: {
      email: string;
      password: string;
      name: string;
    };
  };
};

export type MainI18n = {
  home: HomeI18n;
  articles: ArticleI18n;
  pricing: PricingI18n;
  courses: CourseI18n;
  comments: CommentI18n;
  contact: ContactI18n;
};

export type HomeI18n = {
  title: string;
  about_us: {
    title: string;
    description: string[];
  };
  info: {
    students: string;
    teachers: string;
    satisfaction: string;
  };
  focus: {
    title: string;
    cards: {
      title: string;
      description: string;
    }[];
    note: string[];
  };
};

export type CardPricingType = {
  title: string;
  price: {
    currency: string;
    amount: number;
    time: string;
  };
  content: string[];
  button: string;
  selectionMonths?: {
    title: string;
    subtitle: string;
    unit_singular: string;
    unit_plural: string;
    total_weeks: string;
    btn_accept: string;
    alert_confirm: string;
  };
  disabled?: boolean;
};

export type PricingI18n = {
  title: string;
  select_teacher: string;
  type: {
    standard: CardPricingType;
    conversation: CardPricingType;
    group: CardPricingType;
  };
  info: {
    title: string;
    description: string;
    button?: string;
  }[];
  no_classes: {
    title: string;
    description: string;
    badge: string;
  };
};

export type ContactI18n = {
  title: string;
  form: {
    name: string;
    subject: string;
    message: string;
    button: string;
  };
  etsy: {
    title: string;
    description: string;
  };
  podcast: {
    title: string;
    description: string;
  };
  call: {
    title: string;
    description: string;
  };
};

export type ArticleI18n = {
  title: string;
  summary: string[];
};

export type CardModuleType = {
  sessions: [number, string];
  homeworks: [number, string];
  title: string;
  description: string;
  content: string[];
};

export type GroupCourseI18n = {
  status: string;
  badge: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  deadline: {
    label: string;
    units: string[];
  };
  facts: {
    value: string;
    label: string;
  }[];
  card: {
    price_note: string;
    includes: string[];
    cta: string;
    cta_closed: string;
    question: string;
    seats: string;
  };
  schedule: {
    eyebrow: string;
    title: string;
    description: string;
    days: string;
    group: string;
    first_class: string;
    last_class: string;
    time_zone: string;
    local_time: string;
  };
  syllabus: {
    eyebrow: string;
    title: string;
    description: string;
    preview_label: string;
    levels: {
      level: string;
      name: string;
      topics: string[];
    }[];
    more: string;
    guide_note: string;
    guide_cta: string;
  };
  images: {
    cover_alt: string;
    schedule_alt: string;
    schedule_caption: string;
    zoom: string;
    close: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  form: {
    eyebrow: string;
    title: string;
    description: string;
    name: string;
    name_placeholder: string;
    email: string;
    email_placeholder: string;
    optional: string;
    level: string;
    levels: {
      value: string;
      label: string;
      description: string;
    }[];
    group: string;
    group_any: string;
    message: string;
    message_placeholder: string;
    submit: string;
    note: string;
  };
  closing: {
    title: string;
    description: string;
    cta: string;
  };
  mobile_bar: {
    cta: string;
  };
};

export type CourseI18n = {
  title: string;
  group_course: GroupCourseI18n;
  self_paced: {
    badge: string;
    title: string;
  };
  summary: string[];
  ideal_for: {
    title: string;
    title_color: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  modules: CardModuleType[];
};

export type ModalComent = {
  title: string;
  description: string;
  submit: string;
  cleanup: string;
  placeholder: string;
  loading: string;
};

export type CommentI18n = {
  best: string;
  latest: string;
  title: string;
  button: string;
  modal: ModalComent;
  summary: {
    title: string;
    review_one: string;
    review_other: string;
    empty: string;
  };
};

export type FooterI18n = {
  license: string;
  privacy_policy: string;
  terms_of_service: string;
};

// Props para SEO de los componentes
export type StructuredDataType = "organization" | "course" | "webpage";
export interface PropsSEO {
  lang: string;
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  noindex: boolean; // true para páginas legales/internas
  keywords: string;
  structuredDataType?: StructuredDataType;
  structuredData?: Record<string, any>;
}

export interface StructureDataTypes {
  type: StructuredDataType;
  data: Record<string, any>;
}

export type PaymentPayload = {
  amount: number;
  currency: string;
  payment_method: string;
};

export interface SEOTranslations {
  [key: string]: {
    [page: string]: {
      title: string;
      description: string;
      keywords: string;
      ogImage?: string;
      structuredDataType: "organization" | "course" | "webpage";
      structuredData: Record<string, any>;
    };
  };
}

export type SecurityHallOfFameI18n = {
  title: string;
  subtitle: string;
  intro: string;
  examples_title: string;
  researchers: Array<{
    name: string;
    severity: string;
    title: string;
    finding_title: string;
    finding_desc: string;
  }>;
  thank_you_title: string;
  thank_you_desc: string;
};

// Tipo principal que representa toda la estructura
export interface InfoI18n {
  header: {
    title: string;
    subtitle: string;
  };
  privacyPolicy: {
    title: string;
    sections: {
      informationCollection: {
        title: string;
        content: string;
      };
      dataProtection: {
        title: string;
        content: string;
      };
      communications: {
        title: string;
        content: string;
      };
      cookies: {
        title: string;
        content: string;
      };
      policyChanges: {
        title: string;
        content: string;
      };
    };
  };
  termsConditions: {
    title: string;
    sections: {
      platformUse: {
        title: string;
        content: string;
      };
      intellectualProperty: {
        title: string;
        content: string;
      };
      liabilityLimitation: {
        title: string;
        content: string;
      };
      paymentsSubscriptions: {
        title: string;
        content: string;
      };
      applicableLaw: {
        title: string;
        content: string;
      };
    };
  };
  license: {
    title: string;
    sections: {
      usageLicense: {
        title: string;
        content: string;
      };
      restrictions: {
        title: string;
        content: string;
        button: string;
      };
    };
  };
  securityHallOfFame: {
    title: string;
    content: string;
    button: string;
  };
}

export type AvatarProps = {
  name: string;
  url_img: string;
};

export type PricingApiResponse = {
  country: string;
  currency: string;
  symbol: string;
  level: "high" | "low";
  countryGroup: string;
  isDevelopment: boolean;
  // Indica si el flag de ofertas está activo (ver src/config/pricing.ts)
  offers_enabled: boolean;
  // Precio tachado: solo viene definido cuando offers_enabled es true
  old_prices?: PriceStructure;
  prices: PriceStructure;
};

export interface PriceStructure {
  individual_standard: number;
  individual_conversation: number;
  group: number;
}

export interface CalPricingResponse {
  prices: PriceStructure;
  symbol: string;
  country?: string;
  // Añadir precios para Cal.com (en centavos)
  cal_standard: number;
  cal_conversation: number;
  cal_group: number;
}

export interface BookingPaymentRequest {
  amount: number;
  currency: string;
  payment_method: string;
  event_type_id: number;
  start_time: string;
  attendee_name: string;
  attendee_email: string;
  attendee_timezone: string;
  attendee_phone?: string;
}

export type Articles = {
  title: string;
  pdfUrl: string;
  imageUrl: string;
};

export interface ArticlesAstro {
  id: string;
  data: Articles;
  filePath: string;
  digest: string;
  collection: string;
}

export type Lang = "es" | "en" | "fr" | "de" | "ar" | "it" | "pt";

export class FrontendError extends Error {
  public readonly code?: FrontendErrorCode;

  constructor(message: string, code?: FrontendErrorCode) {
    super(message);
    this.name = "FrontendError";
    this.code = code;
    // Maintains proper stack trace (only in V8)
    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export function isFrontendError(err: unknown): err is FrontendError {
  return err instanceof FrontendError;
}

export enum DashboardAdminTypes {
  DASHBOARD = "panel de control",
  USERS = "profesores y estudiantes",
  COURSES = "cursos",
  CLASSES = "crear clases",
  PAYMENTS = "pagos",
  CONTENT = "contenido",
  SURVEYS = "encuestas",
}

export interface MetricData {
  dimensionValues: Array<{ value: string }>;
  metricValues: Array<{ value?: string }>;
}

export interface MetricsResponse {
  rows: MetricData[];
}

export type ParsedMetrics = {
  yearMonth: string;
  activeUsers: number;
  totalUsers: number;
  newUsers: number;
  sessions: number;
  engagedSessions: number;
  avgSessionDuration: number;
  bounceRate: number;
  sessionsPerUser: number;
};

export type ParsedArticleMetrics = {
  yearMonth: string;
  eventName: string;
  eventCount: number;
  totalUsers: number;
};

export type ParsedClassMetrics = {
  yearMonth: string;
  eventName: string;
  bookings: number;
};
