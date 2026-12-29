import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../components/common/layout/header";
import { ThemeProvider } from "../components/common/dark-light-mode/themeContext";

const nav = ["#home", "#about", "#projects", "#articles", "#contact"];

describe("header navigation", () => {
  it("renders desktop and mobile links without nested anchors", () => {
    const { container } = render(
      <ThemeProvider>
        <Header nav={nav} />
      </ThemeProvider>
    );

    const links = screen.getAllByRole("link");
    // Logo + 5 desktop links + 5 mobile links
    expect(links).toHaveLength(11);
    expect(container.querySelector("a a")).toBeNull();
    expect(screen.getAllByRole("link", { name: "home" })[0]).toHaveAttribute(
      "href",
      "/#home"
    );
  });

  it("opens and closes the mobile navigation menu", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ThemeProvider>
        <Header nav={nav} />
      </ThemeProvider>
    );

    const mobileMenu = container.querySelector(
      'div[class*="shadow-3xl"]'
    ) as HTMLElement;
    const hamburger = container.querySelector(
      'div[class*="container"]'
    ) as HTMLElement;

    expect(mobileMenu.className).not.toContain("opacity-100");
    expect(mobileMenu.className).toContain("translate-y-[-10%]");

    await user.click(hamburger);
    expect(mobileMenu.className).toContain("opacity-100");
    expect(mobileMenu.className).toContain("translate-y-0");
    expect(mobileMenu.className).not.toContain("translate-y-[-10%]");

    await user.click(hamburger);
    expect(mobileMenu.className).not.toContain("opacity-100");
    expect(mobileMenu.className).toContain("translate-y-[-10%]");
  });
});
