/**
 * @jest-environment node
 */
import { GET } from "../app/api/hello/route";
import {
  generateMetadata,
  generateStaticParams,
} from "../app/blog/[title]/page";
import { metadata as blogIndexMetadata } from "../app/blog/page";
import { metadata as homeMetadata } from "../app/page";

describe("App Router metadata and route handlers", () => {
  it("exposes the home page metadata", () => {
    expect(homeMetadata.title).toBe("karam koujan | Front end Dev");
    expect(homeMetadata.description).toContain("front end developer");
    expect(homeMetadata.openGraph?.url).toBe("https://karamkoujan.vercel.app");
    expect(homeMetadata.twitter).toMatchObject({
      card: "summary",
      title: "karam koujan | Front end Dev",
    });
  });

  it("exposes the blog index metadata", () => {
    expect(blogIndexMetadata.title).toBe("karam koujan | Blog");
    expect(blogIndexMetadata.description).toBe("karam koujan's blog");
  });

  it("generates static params for every blog article", async () => {
    const params = await generateStaticParams();

    expect(params).toHaveLength(5);
    expect(params).toEqual(
      expect.arrayContaining([
        { title: "ArrowFunctionVsRegularFunction" },
        { title: "infiniteScrolling" },
        { title: "strictEqualVsLooseEqual" },
        { title: "theEventLoop" },
        { title: "varVsLetVsConst" },
      ])
    );
  });

  it("uses introduction for article metadata when present", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ title: "theEventLoop" }),
    });

    expect(metadata.title).toBe("The Event Loop");
    expect(metadata.description).toContain("event loop model");
    expect(metadata.openGraph).toMatchObject({
      title: "The Event Loop",
      url: "/blog/theEventLoop",
      description: metadata.description,
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary",
      title: "The Event Loop",
    });
  });

  it("falls back to description for articles without introduction", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ title: "ArrowFunctionVsRegularFunction" }),
    });

    expect(metadata.title).toBe("Arrow function vs Regular function");
    expect(metadata.description).toContain("Arrow function and regular function");
  });

  it("returns the hello API response", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ name: "John Doe" });
  });
});
