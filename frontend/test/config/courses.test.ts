import { describe, it, expect, vi, afterEach } from "vitest";
import {
  COURSE_START_DATE,
  ENROLLMENT_DEADLINE,
  GROUP_COURSE,
  WHATSAPP_MESSAGES,
  courseTime,
  dayOfMonth,
  enrollmentDeadline,
  formatCourseDate,
  formatCourseRange,
  isEnrollmentOpen,
  whatsappLink,
} from "@/config/courses";

describe("courses config", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("courseTime", () => {
    it("converts a Madrid winter time to UTC", () => {
      expect(courseTime("2026-12-08", "11:00").toISOString()).toBe(
        "2026-12-08T10:00:00.000Z",
      );
    });

    it("converts a Madrid summer time to UTC", () => {
      expect(courseTime("2026-07-01", "11:00").toISOString()).toBe(
        "2026-07-01T09:00:00.000Z",
      );
    });

    it("defaults to midnight", () => {
      expect(courseTime("2026-12-08").toISOString()).toBe(
        "2026-12-07T23:00:00.000Z",
      );
    });
  });

  describe("enrollment", () => {
    it("ends at midnight in Madrid on the deadline", () => {
      expect(enrollmentDeadline().getTime()).toBe(
        courseTime(ENROLLMENT_DEADLINE).getTime(),
      );
    });

    it("is open before the deadline and closed after it", () => {
      const deadline = enrollmentDeadline().getTime();
      expect(isEnrollmentOpen(deadline - 1)).toBe(true);
      expect(isEnrollmentOpen(deadline)).toBe(false);
    });

    it("uses the current time by default", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-11-01T00:00:00Z"));
      expect(isEnrollmentOpen()).toBe(true);
      vi.setSystemTime(new Date("2027-01-01T00:00:00Z"));
      expect(isEnrollmentOpen()).toBe(false);
    });
  });

  describe("formatCourseDate", () => {
    it("formats with the mapped locale", () => {
      expect(formatCourseDate("2026-12-08", "en")).toBe("8 December");
      expect(formatCourseDate("2026-12-08", "pt")).toBe("8 de dezembro");
      expect(formatCourseDate("2026-12-08", "ar")).toContain("8");
    });

    it("falls back to the language code", () => {
      expect(formatCourseDate("2026-12-08", "es")).toBe("8 de diciembre");
    });
  });

  describe("formatCourseRange", () => {
    it("formats the course range without leading zeros", () => {
      const range = formatCourseRange("en");
      expect(range).toContain("8");
      expect(range).toContain("31");
      expect(range).toContain("December");
      expect(range).not.toMatch(/(^|\D)0\d/);
    });
  });

  it("returns the day of the month", () => {
    expect(dayOfMonth(COURSE_START_DATE)).toBe(8);
  });

  describe("whatsappLink", () => {
    it("links to the course number without text", () => {
      expect(whatsappLink()).toBe(`https://wa.me/${GROUP_COURSE.whatsapp}`);
    });

    it("encodes the message", () => {
      expect(whatsappLink("Hola, ¿qué tal?")).toBe(
        `https://wa.me/${GROUP_COURSE.whatsapp}?text=${encodeURIComponent("Hola, ¿qué tal?")}`,
      );
    });
  });

  it("describes a group schedule", () => {
    expect(WHATSAPP_MESSAGES.groupSchedule("G3", "12:00", "13:00")).toBe(
      "Grupo 3 (martes y jueves, 12:00–13:00)",
    );
  });
});
