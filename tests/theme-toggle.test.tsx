import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "../components/common/dark-light-mode/themeContext";
import Toggle from "../components/common/dark-light-mode/themeToggle";

describe("dark / light theme toggle", () => {
  it("defaults to light, persists changes, and updates the document class", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ThemeProvider>
        <Toggle />
      </ThemeProvider>
    );

    expect(document.documentElement).toHaveClass("light");
    expect(document.documentElement).not.toHaveClass("dark");
    expect(window.localStorage.getItem("color-theme")).toBe("light");

    const icon = container.querySelector("svg");
    expect(icon).toBeInTheDocument();
    await user.click(icon as Element);

    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement).not.toHaveClass("light");
    expect(window.localStorage.getItem("color-theme")).toBe("dark");

    await user.click(container.querySelector("svg") as Element);

    expect(document.documentElement).toHaveClass("light");
    expect(window.localStorage.getItem("color-theme")).toBe("light");
  });

  it("restores a saved dark theme", () => {
    window.localStorage.setItem("color-theme", "dark");

    const { container } = render(
      <ThemeProvider>
        <Toggle />
      </ThemeProvider>
    );

    expect(document.documentElement).toHaveClass("dark");
    expect(window.localStorage.getItem("color-theme")).toBe("dark");
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders deterministic light markup on the server even when dark is stored", () => {
    const { renderToStaticMarkup } = jest.requireActual(
      "react-dom/server.node"
    ) as typeof import("react-dom/server");
    window.localStorage.setItem("color-theme", "dark");

    const html = renderToStaticMarkup(
      <ThemeProvider>
        <Toggle />
      </ThemeProvider>
    );

    expect(html).toContain("text-color-secondary");
    expect(html).not.toContain("text-color-white dark:text-color-white");
  });
});
