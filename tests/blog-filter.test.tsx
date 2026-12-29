import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Articles from "../components/blog";
import type { articleI } from "../types/components/blog";

const articles: articleI[] = [
  {
    title: "JS article",
    image: "/js.png",
    introduction: "JavaScript intro",
    tags: ["javascript"],
    placeholder: "#111111",
    duration: "3 min",
    date: "1 jan. 2026",
    link: "/blog/js",
  },
  {
    title: "CSS article",
    image: "/css.png",
    introduction: "CSS intro",
    tags: ["css"],
    placeholder: "#222222",
    duration: "4 min",
    date: "2 jan. 2026",
    link: "/blog/css",
  },
  {
    title: "React article",
    image: "/react.png",
    introduction: "React intro",
    tags: ["javascript", "react"],
    placeholder: "#333333",
    duration: "5 min",
    date: "3 jan. 2026",
    link: "/blog/react",
  },
];

const tags = ["javascript", "css", "react"];

describe("blog tag filtering", () => {
  it("shows all articles initially", () => {
    render(<Articles articles={articles} tags={tags} />);

    expect(screen.getByText("JS article")).toBeInTheDocument();
    expect(screen.getByText("CSS article")).toBeInTheDocument();
    expect(screen.getByText("React article")).toBeInTheDocument();
  });

  it("filters by a single tag", async () => {
    const user = userEvent.setup();
    render(<Articles articles={articles} tags={tags} />);

    await user.click(screen.getByRole("button", { name: "css" }));

    expect(screen.queryByText("JS article")).not.toBeInTheDocument();
    expect(screen.getByText("CSS article")).toBeInTheDocument();
    expect(screen.queryByText("React article")).not.toBeInTheDocument();
  });

  it("requires all selected tags and supports clearing filters", async () => {
    const user = userEvent.setup();
    render(<Articles articles={articles} tags={tags} />);

    await user.click(screen.getByRole("button", { name: "javascript" }));
    await user.click(screen.getByRole("button", { name: "react" }));

    expect(screen.queryByText("JS article")).not.toBeInTheDocument();
    expect(screen.queryByText("CSS article")).not.toBeInTheDocument();
    expect(screen.getByText("React article")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "css" }));

    expect(screen.getByText(/No Articles found with this/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "css" }));
    await user.click(screen.getByRole("button", { name: "react" }));
    await user.click(screen.getByRole("button", { name: "javascript" }));

    expect(screen.getByText("JS article")).toBeInTheDocument();
    expect(screen.getByText("CSS article")).toBeInTheDocument();
    expect(screen.getByText("React article")).toBeInTheDocument();
  });
});
