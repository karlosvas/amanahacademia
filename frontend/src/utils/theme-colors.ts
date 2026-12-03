import { Theme } from "@/enums/enums";

export function themeColor(name: string, theme?: Theme): string {
  if (typeof document === "undefined") return "";
  const variable = `--color-${name}`;
  if (!theme) {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(variable)
      .trim();
  }
  const probe = document.createElement("div");
  probe.className = theme;
  probe.hidden = true;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).getPropertyValue(variable).trim();
  probe.remove();
  return value;
}

export function withAlpha(color: string, alpha: number): string {
  const hex = color.replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    const [r, g, b] = [0, 2, 4].map((i) =>
      Number.parseInt(hex.slice(i, i + 2), 16),
    );
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `color-mix(in srgb, ${color} ${alpha * 100}%, transparent)`;
}
