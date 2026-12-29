import type { Metadata } from "next";
import { parseMdFileToObj } from "../lib/";
import { websiteMetaData } from "../data/config";
import cardProfileImg from "../public/assets/images/cardProfileImg.jpg";
import Layout from "../components/common/layout";
import Introduction from "../components/landing/introduction";
import About from "../components/about";
import Projects from "../components/landing/projects";
import Articles from "../components/landing/articles";
import Contact from "../components/landing/contact";
import type {
  aboutI,
  articlesI,
  contactI,
  introductionI,
  projectI,
} from "../types/pages";

const title = "karam koujan | Front end Dev";

export const metadata: Metadata = {
  title,
  description: websiteMetaData.description,
  authors: [{ name: websiteMetaData.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title,
    url: websiteMetaData.url,
    description: websiteMetaData.description,
    siteName: websiteMetaData.name,
    images: [{ url: cardProfileImg.src, alt: "karam's image" }],
  },
  twitter: {
    card: "summary",
    title,
    description: websiteMetaData.description,
    images: [{ url: cardProfileImg.src, alt: "karam's image" }],
  },
};

export default async function Home() {
  const commonPath = ["content"];
  const [
    navData,
    aboutData,
    projectsData,
    articlesData,
    contactData,
    introductionData,
  ] = await Promise.all([
    parseMdFileToObj<{ nav: string[] }>([...commonPath, "nav", "nav.md"]),
    parseMdFileToObj<aboutI>([...commonPath, "about", "about.md"]),
    parseMdFileToObj<{
      projects: projectI[];
      mlAndSystemProjects: projectI[];
    }>([...commonPath, "projects", "projects.md"]),
    parseMdFileToObj<{ articles: articlesI[]; blogLink: string }>([
      ...commonPath,
      "articles",
      "articles.md",
    ]),
    parseMdFileToObj<contactI>([...commonPath, "contact", "contact.md"]),
    parseMdFileToObj<introductionI>([
      ...commonPath,
      "introduction",
      "introduction.md",
    ]),
  ]);

  return (
    <Layout nav={navData.data.nav}>
      <Introduction introduction={introductionData.data} />
      <About about={aboutData.data} />
      <Projects
        id="projects"
        title="Full Stack Projects"
        projects={projectsData.data.projects}
      />
      <Projects
        id="ml-projects"
        title="ML and System Projects"
        projects={projectsData.data.mlAndSystemProjects}
      />
      <Articles
        articles={articlesData.data.articles}
        blogLink={articlesData.data.blogLink}
      />
      <Contact contact={contactData.data} />
    </Layout>
  );
}
