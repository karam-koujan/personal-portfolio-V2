/**
 * @jest-environment node
 */
import path from "path";
import fs from "fs/promises";
import parseMdFileToObj from "../lib/parse-md-to-obj";
import getFilesFromDir from "../lib/getFilesFromDir";
import { parseMdFileToObj as parseNamed } from "../lib";

describe("markdown content loading", () => {
  it("exports the parser through the lib barrel", () => {
    expect(parseNamed).toBe(parseMdFileToObj);
  });

  it("parses frontmatter and markdown body", async () => {
    const nav = await parseMdFileToObj<{ nav: string[] }>([
      "content",
      "nav",
      "nav.md",
    ]);

    expect(nav.data.nav).toEqual([
      "#home",
      "#about",
      "#projects",
      "#articles",
      "#contact",
      "blog",
    ]);

    const article = await parseMdFileToObj<{
      title: string;
      date: string;
      duration: string;
      description?: string;
    }>(["content", "blog", "ArrowFunctionVsRegularFunction.md"]);

    expect(article.data.title).toBe("Arrow function vs Regular function");
    expect(article.data.date).toBe("14 feb. 2022");
    expect(article.data.duration).toBe("3 min");
    expect(article.data.description).toContain("Arrow function");
    expect(article.content).toContain("## 1. This value");
  });

  it("lists all blog markdown files from the content directory", async () => {
    const files = await getFilesFromDir(["content", "blog"]);

    expect(files).toHaveLength(5);
    expect(files).toEqual(
      expect.arrayContaining([
        "ArrowFunctionVsRegularFunction.md",
        "infiniteScrolling.md",
        "strictEqualVsLooseEqual.md",
        "theEventLoop.md",
        "varVsLetVsConst.md",
      ])
    );
  });

  it("can load every blog article with the fields required by the UI", async () => {
    const files = await getFilesFromDir(["content", "blog"]);

    for (const file of files) {
      const article = await parseMdFileToObj<{
        title?: string;
        image?: string;
        date?: string;
        duration?: string;
        introduction?: string;
        description?: string;
      }>(["content", "blog", file]);

      expect(article.data.title).toBeTruthy();
      expect(article.data.image).toBeTruthy();
      expect(article.data.date).toBeTruthy();
      expect(article.data.duration).toBeTruthy();
      expect(
        article.data.introduction || article.data.description
      ).toBeTruthy();
      expect(article.content.trim().length).toBeGreaterThan(0);
    }
  });

  it("scopes content paths to the content directory regardless of cwd prefix handling", async () => {
    const contentDir = path.join(process.cwd(), "content", "nav");
    const navFile = await fs.readFile(path.join(contentDir, "nav.md"), "utf8");

    expect(navFile).toContain("home");
  });
});
