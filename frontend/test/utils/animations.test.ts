import { describe, it, expect, vi, beforeEach } from "vitest";

const { to, add } = vi.hoisted(() => ({
  to: vi.fn(),
  add: vi.fn((_query: string, fn: () => void) => fn()),
}));

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    to,
    matchMedia: () => ({ add }),
    utils: {
      toArray: (selector: string) =>
        Array.from(document.querySelectorAll(selector)),
    },
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {} }));

import { animateTitleLines } from "@/utils/animations";

const transitionEnd = (target: Element, propertyName: string) => {
  const event = new Event("transitionend", { bubbles: true });
  Object.defineProperty(event, "propertyName", { value: propertyName });
  target.dispatchEvent(event);
};

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("animateTitleLines", () => {
  beforeEach(() => {
    to.mockClear();
    add.mockClear();
    document.body.innerHTML = "";
  });

  it("only animates when reduced motion is not requested", () => {
    animateTitleLines();
    expect(add).toHaveBeenCalledWith(
      "(prefers-reduced-motion: no-preference)",
      expect.any(Function),
    );
  });

  it("expands on scroll when no fade-in precedes the line", () => {
    document.body.innerHTML = `<p></p><span class="title-line"></span>`;
    const line = document.querySelector(".title-line");

    animateTitleLines();

    expect(to).toHaveBeenCalledWith(
      line,
      expect.objectContaining({
        scaleX: 1,
        scrollTrigger: { trigger: line, start: "top 90%", once: true },
      }),
    );
  });

  it("waits for the parent fade-in opacity transition", async () => {
    document.body.innerHTML = `<div class="scroll-fade-in"><h2>Title</h2><span class="title-line"></span></div>`;
    const fadeIn = document.querySelector(".scroll-fade-in")!;
    const line = document.querySelector(".title-line");

    animateTitleLines();
    transitionEnd(fadeIn, "transform");
    transitionEnd(fadeIn.querySelector("h2")!, "opacity");
    await flush();
    expect(to).not.toHaveBeenCalled();

    transitionEnd(fadeIn, "opacity");
    await flush();
    expect(to).toHaveBeenCalledWith(
      line,
      expect.objectContaining({ scaleX: 1, scrollTrigger: undefined }),
    );
  });

  it("waits for the previous sibling fade-in", async () => {
    document.body.innerHTML = `<h2 class="scroll-fade-in">Title</h2><span class="title-line"></span>`;
    const fadeIn = document.querySelector(".scroll-fade-in")!;

    animateTitleLines();
    expect(to).not.toHaveBeenCalled();

    transitionEnd(fadeIn, "opacity");
    await flush();
    expect(to).toHaveBeenCalledTimes(1);
  });

  it("expands on scroll when the line has no previous sibling", () => {
    document.body.innerHTML = `<span class="title-line"></span>`;

    animateTitleLines();

    expect(to).toHaveBeenCalledTimes(1);
  });
});
