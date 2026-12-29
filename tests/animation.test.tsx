/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import Title from "../components/common/title";
import * as animations from "../styles/animation";

describe("styled-components animation setup", () => {
  it("exports all configured animation keyframes", () => {
    expect(Object.keys(animations).sort()).toEqual(
      [
        "blink",
        "bounceInTop",
        "fadeIn",
        "fadeInDown",
        "fadeInUp",
        "scale",
        "slideX",
        "typeWriter",
      ].sort()
    );
  });

  it("injects keyframes and animation CSS when a section title becomes visible", () => {
    const sheet = new ServerStyleSheet();

    try {
      const html = renderToStaticMarkup(
        sheet.collectStyles(<Title isVisible>About Me</Title>)
      );
      const styles = sheet.getStyleTags();

      expect(html).toContain("About Me");
      expect(styles).toContain("@keyframes");
      expect(styles).toMatch(/animation-name:/);
      expect(styles).toMatch(/animation-duration:\s*0\.5s/);
      expect(styles).toContain("animation-fill-mode:forwards");
    } finally {
      sheet.seal();
    }
  });

  it("does not apply the visibility animation before intersection", () => {
    const sheet = new ServerStyleSheet();

    try {
      renderToStaticMarkup(
        sheet.collectStyles(<Title isVisible={false}>About Me</Title>)
      );
      const styles = sheet.getStyleTags();

      expect(styles).not.toMatch(/animation-name:/);
    } finally {
      sheet.seal();
    }
  });
});
