import type { Metadata } from "next";
import { parseMdFileToObj } from "../../lib/";
import Layout from "../../components/common/layout";
import cardProfileImg from "../../public/assets/images/cardProfileImg.jpg";
import Articles from "../../components/blog/";
import type { articleI } from "../../types/pages/blog/";

const title = "karam koujan | Blog";
const description = "karam koujan's blog";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "karam koujan's blog" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title,
    url: "/blog",
    description,
    siteName: "karam koujan's blog",
    images: [{ url: cardProfileImg.src, alt: "karam's image" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [{ url: cardProfileImg.src, alt: "karam's image" }],
  },
};

export default async function Blogs() {
  const commonPath = ["content"];
  const [navData, articlesData] = await Promise.all([
    parseMdFileToObj<{ nav: string[] }>([...commonPath, "nav", "nav.md"]),
    parseMdFileToObj<{ articles: articleI[] }>([
      ...commonPath,
      "articles",
      "articles.md",
    ]),
  ]);

  const articles = articlesData.data.articles;
  const tags = Array.from(
    new Set(articles.flatMap((article) => article.tags))
  );

  return (
    <Layout nav={navData.data.nav}>
      <Articles articles={articles} tags={tags} />
    </Layout>
  );
}
