import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "../components/landing/contact";

const contact = {
  contactSource: {
    link: "mailto:karam@example.com",
    text: "email",
    email: "karam@example.com",
  },
  pragraph: "Get in touch",
};

const originalFetch = global.fetch;

describe("contact form", () => {
  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("shows validation errors for invalid input", async () => {
    const user = userEvent.setup();
    render(<Contact contact={contact} />);

    await user.type(screen.getByLabelText("full name"), "Karam");
    await user.type(screen.getByLabelText("email"), "not-an-email");
    await user.tab();
    await user.type(screen.getByLabelText("message"), "Hello");
    await user.click(screen.getByRole("button", { name: /send/i }));

    expect(
      await screen.findByText("Please enter a valid email!")
    ).toBeInTheDocument();
  });

  it("submits valid form data to the contact endpoint", async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValue({ status: 200 } as Response);
    global.fetch = fetchMock as unknown as typeof fetch;
    const user = userEvent.setup();
    render(<Contact contact={contact} />);

    await user.type(screen.getByLabelText("full name"), "Karam");
    await user.type(screen.getByLabelText("email"), "karam@example.com");
    await user.type(screen.getByLabelText("message"), "Hello there");
    await user.click(screen.getByRole("button", { name: /send/i }));

    expect(fetchMock).toHaveBeenCalled();
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://public.herotofu.com/v1/490b2d00-4e9b-11ed-8970-6943e4ac8982"
    );
    expect(options).toMatchObject({
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: "Karam",
        email: "karam@example.com",
        message: "Hello there",
      }),
    });
    expect(
      await screen.findByText("The email is sent successfully")
    ).toBeInTheDocument();
  });
});
