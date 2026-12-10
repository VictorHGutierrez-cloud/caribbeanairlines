/** Deck v2 palette — scoped to /v2 only */
export const v2 = {
  paper: "#F3EFE6",
  ink: "#16161D",
  midnight: "#12121E",
  coral: "#FF355E",
  teal: "#0E7C84",
  amber: "#E8A317",
  inkMuted: "rgba(22, 22, 29, 0.62)",
  line: "rgba(22, 22, 29, 0.14)",
  lineOnDark: "rgba(255, 255, 255, 0.14)",
} as const;

export type DeckTone = "midnight" | "paper";