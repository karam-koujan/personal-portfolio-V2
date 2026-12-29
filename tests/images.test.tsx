/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import Projects from "../components/landing/projects";
import LandingArticles from "../components/landing/articles";
import BlogArticles from "../components/blog";

const project = {
  title: "Sample project",
  image: "/assets/images/portfolio2.png",
  repo: "https://example.com/repo",
  text: "Sample project description",
  placeholder: "#4b6cc1",
  link: "https://example.com/demo",
  techs: ["Next.js"],
};

const article = {
  title: "Sample article",
  image: "/assets/images/blog/article1.png",
  introduction: "Sample article introduction",
  tags: ["Next.js"],
  placeholder: "#4b6cc1",
  duration: "5 min",
  date: "2026-01-01",
  link: "/blog/sample-article",
};

describe("project and article card images", () => {
  it("renders project images in a fixed-ratio placeholder with a responsive srcset", () => {
    const sheet = new ServerStyleSheet();

    try {
      const html = renderToStaticMarkup(
        sheet.collectStyles(<Projects projects={[project]} />)
      );
      const styles = sheet.getStyleTags();

      expect(styles).toMatch(/aspect-ratio:\s*100\s*\/\s*70/);
      expect(styles).toContain("background-color:#4b6cc1");
      expect(html).toContain('sizes="(max-width: 1024px) 100vw, 300px"');
      expect(html).toMatch(/srcSet="[^"]*640w/);
      expect(html).toContain("object-fit:cover");
      expect(html).toContain("object-position:center");
    } finally {
      sheet.seal();
    }
  });

  it("renders landing article images in a fixed-ratio placeholder with a responsive srcset", () => {
    const sheet = new ServerStyleSheet();

    try {
      const html = renderToStaticMarkup(
        sheet.collectStyles(
          <LandingArticles articles={[article]} blogLink="/blog" />
        )
      );
      const styles = sheet.getStyleTags();

      expect(styles).toMatch(/aspect-ratio:\s*100\s*\/\s*60/);
      expect(styles).toContain("background-color:#4b6cc1");
      expect(html).toContain(
        'sizes="(max-width: 512px) 100vw, (max-width: 768px) 50vw, 380px"'
      );
      expect(html).toMatch(/srcSet="[^"]*640w/);
    } finally {
      sheet.seal();
    }
  });

  it("renders blog index images in a fixed-ratio placeholder with a responsive srcset", () => {
    const sheet = new ServerStyleSheet();

    try {
      const html = renderToStaticMarkup(
        sheet.collectStyles(
          <BlogArticles articles={[article]} tags={["Next.js"]} />
        )
      );
      const styles = sheet.getStyleTags();

      expect(styles).toMatch(/aspect-ratio:\s*100\s*\/\s*60/);
      expect(styles).toContain("background-color:#4b6cc1");
      expect(html).toContain(
        'sizes="(max-width: 512px) 100vw, (max-width: 768px) 50vw, 340px"'
      );
      expect(html).toMatch(/srcSet="[^"]*640w/);
    } finally {
      sheet.seal();
    }
  });
});
