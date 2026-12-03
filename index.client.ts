import type { PluginClientContext } from "@getpaseo/plugin/client";

// Coastal Linen, ported from the Rex app theme of the same name
// (Rex.app SuperDesignTokens themes.json, id "coastal-linen", sRGB cssVariables).
// Rex's translucent control/hover/selected tokens are composited onto their
// surfaces, since Paseo theme colors must be opaque hex.
export default function contribute(client: PluginClientContext) {
  return client.addTheme({
    id: "coastal-linen",
    name: "Coastal Linen",
    appearance: "light",
    colors: {
      background: "#faf6ee", // --super-bg
      foreground: "#3d4652", // --super-text
      raised: "#fcfaf5", // --super-raised
      control: "#f1ede6", // --super-hover over --super-bg
      border: "#eae7e1", // --super-border
      accent: "#12758a", // --super-accent
      mutedForeground: "#656c74", // --super-text-secondary
      foregroundExtraMuted: "#84898e", // --super-text-tertiary
      // Paseo also uses ring as the terminal's bright black (ANSI 8).
      ring: "#7a828c", // --super-tt-8
      sidebar: "#efece5", // --super-sidebar
      sidebarHover: "#e6e4de", // --super-hover over --super-sidebar
      sidebarSelected: "#dedcd7", // --super-selected over --super-sidebar
    },
  });
}
