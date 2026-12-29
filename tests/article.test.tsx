/**
 * @jest-environment node
 */
import { renderToStaticMarkup } from "react-dom/server";
import Article from "../components/blog/article";

describe("blog article rendering", () => {
  it("renders the article header and markdown content as HTML", () => {
    const html = renderToStaticMarkup(
      <Article
        article={{
          data: {
            title: "Test Article",
            date: "1 jan. 2026",
            duration: "2 min",
            image: "/test.png",
            tags: ["testing"],
          },
          content: [
            "## A heading",
            "",
            "Some **bold** text and `inline` code.",
            "",
            "```js",
            "const answer = 42;",
            "```",
          ].join("\n"),
        }}
      />
    );

    expect(html).toContain("Test Article");
    expect(html).toContain("1 jan. 2026");
    expect(html).toContain("2 min read");
    expect(html).toContain("<h2>A heading</h2>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<code>inline</code>");
    expect(html).toContain('<pre><code class="language-js">');
    expect(html).toContain("const answer = 42;");
  });

  it("escapes raw HTML in markdown by default", () => {
    const html = renderToStaticMarkup(
      <Article
        article={{
          data: {
            title: "Safe Article",
            date: "1 jan. 2026",
            duration: "1 min",
            image: "/test.png",
          },
          content: '<script>alert("xss")</script>',
        }}
      />
    );

    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });
});
