export const ENROLLMENT_DEADLINE = "2026-12-08";
export const COURSE_START_DATE = "2026-12-08";
export const COURSE_END_DATE = "2026-12-31";

export type CourseLevel = "A1" | "A2";

export type CourseGroup = {
  id: string;
  level: CourseLevel;
  start: string;
  end: string;
};

export const GROUP_COURSE = {
  price: 28,
  currency: "EUR",
  timeZone: "Europe/Madrid",
  whatsapp: "34644502077",
  maxStudents: 5,
  groups: [
    { id: "G1", level: "A1", start: "11:00", end: "12:00" },
    { id: "G3", level: "A2", start: "12:00", end: "13:00" },
    { id: "G2", level: "A1", start: "13:00", end: "14:00" },
    { id: "G4", level: "A2", start: "14:00", end: "15:00" },
  ] as CourseGroup[],
};

const offsetMinutes = (date: Date, timeZone: string) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );
  const asUtc = Date.UTC(
    +parts.year,
    +parts.month - 1,
    +parts.day,
    +parts.hour,
    +parts.minute,
    +parts.second,
  );
  return (asUtc - date.getTime()) / 60_000;
};

export const courseTime = (date: string, time = "00:00") => {
  const guess = new Date(`${date}T${time}:00Z`);
  return new Date(
    guess.getTime() - offsetMinutes(guess, GROUP_COURSE.timeZone) * 60_000,
  );
};

export const enrollmentDeadline = () => courseTime(ENROLLMENT_DEADLINE);

export const isEnrollmentOpen = (now = Date.now()) =>
  now < enrollmentDeadline().getTime();

const dateLocale = (lang: string) =>
  ({ ar: "ar-u-nu-latn", en: "en-GB", pt: "pt-BR" })[lang] ?? lang;

const dayMonth = (lang: string) =>
  new Intl.DateTimeFormat(dateLocale(lang), {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

const calendarDate = (date: string) => new Date(`${date}T12:00:00Z`);

export const formatCourseDate = (date: string, lang: string) =>
  dayMonth(lang).format(calendarDate(date));

export const formatCourseRange = (lang: string) =>
  dayMonth(lang)
    .formatRange(calendarDate(COURSE_START_DATE), calendarDate(COURSE_END_DATE))
    .replace(/(^|\D)0(\d)/g, "$1$2");

export const dayOfMonth = (date: string) => calendarDate(date).getUTCDate();

export const WHATSAPP_MESSAGES = {
  intro:
    "Hola, quiero reservar una plaza en el curso de español de niveles A1 y A2.",
  introClosed:
    "Hola, me gustaría que me avisarais de la próxima convocatoria del curso de español de niveles A1 y A2.",
  question:
    "Hola, tengo una duda sobre el curso de español de niveles A1 y A2.",
  guides:
    "Hola, me gustaría recibir las guías de gramática de los niveles A1 y A2.",
  labels: {
    name: "Nombre",
    email: "Email",
    level: "Nivel",
    group: "Grupo",
    message: "Mensaje",
  },
  levels: {
    A1: "A1",
    A2: "A2",
    unsure: "No lo sé",
  } as Record<string, string>,
  anyGroup: "Cualquiera",
  groupSchedule: (id: string, start: string, end: string) =>
    `Grupo ${id.replace(/\D/g, "")} (martes y jueves, ${start}–${end})`,
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${GROUP_COURSE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
