import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseMdFileToObj, getFilesFromDir } from "../../../lib/";
import type { MdFile } from "../../../lib/parse-md-to-obj";
import Layout from "../../../components/common/layout";
import Article from "../../../components/blog/article";
import type { articleI, dataI } from "../../../types/pages/blog/[title]";

interface PageProps {
  params: Promise<{ title: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const files = await getFilesFromDir(["content", "blog"]);
  return files.map((file) => ({
    title: file.split(".md")[0],
  }));
}

async function getArticle(title: string): Promise<MdFile<dataI>> {
  return parseMdFileToObj<dataI>([
    "content",
    "blog",
    `${title}.md`,
  ]);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { title } = await params;
  const article = await getArticle(title);
  const { data } = article;
  const description =
    data.introduction || data.description || data.title;

  return {
    title: data.title,
    description,
    authors: [{ name: data.title }],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      title: data.title,
      url: `/blog/${title}`,
      description,
      siteName: data.title,
      images: [{ url: data.image, alt: data.title }],
    },
    twitter: {
      card: "summary",
      title: data.title,
      description,
      images: [{ url: data.image, alt: data.title }],
    },
  };
}

export default async function Blog({ params }: PageProps) {
  const { title } = await params;
  const files = await getFilesFromDir(["content", "blog"]);
  const validSlugs = files.map((file) => file.split(".md")[0]);
  if (!validSlugs.includes(title)) {
    notFound();
  }

  const [navData, article] = await Promise.all([
    parseMdFileToObj<{ nav: string[] }>(["content", "nav", "nav.md"]),
    getArticle(title),
  ]);

  return (
    <Layout nav={navData.data.nav}>
      <Article article={article as articleI} />
    </Layout>
  );
}
