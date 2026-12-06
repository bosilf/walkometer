import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, afterEach } from "vitest";
import CircularCountdown from "../components/CircularCountdown";

afterEach(cleanup);

describe("CircularCountdown integration", () => {
  it("starts with the selected hours and minutes", async () => {
    const user = userEvent.setup();

    render(<CircularCountdown />);

    const minutes = screen.getByRole("spinbutton", {
      name: "Minutes",
    });
    const hours = screen.getByRole("spinbutton", {
      name: "Hours",
    });

    minutes.focus();
    await user.keyboard("{ArrowUp}{ArrowUp}");
    hours.focus();
    await user.keyboard("{ArrowUp}{ArrowUp}{ArrowUp}");

    await user.click(screen.getByRole("button", { name: "Start Walkometer" }));

    expect(screen.getByText("3:02:00")).not.toBeNull();

    expect(screen.getByRole("button", { name: "Pause" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Reset" })).not.toBeNull();

    expect(screen.queryByRole("spinbutton")).toBeNull();
  });

  it("keeps the time picker open at zero", async () => {
    const user = userEvent.setup();

    render(<CircularCountdown />);

    await user.click(screen.getByRole("button", { name: "Start Walkometer" }));

    expect(screen.getByRole("spinbutton", { name: "Hours" })).not.toBeNull();
    expect(screen.getByRole("spinbutton", { name: "Minutes" })).not.toBeNull();
    expect(
      screen.getByRole("button", { name: "Start Walkometer" }),
    ).not.toBeNull();

    expect(screen.queryByRole("button", { name: "Pause" })).toBeNull();
  });

  it("returns to the time picker after confirming reset", async () => {
    const user = userEvent.setup();

    render(<CircularCountdown />);
    const minutes = screen.getByRole("spinbutton", {
      name: "Minutes",
    });

    minutes.focus();
    await user.keyboard("{ArrowUp}{ArrowUp}");
    await user.click(screen.getByRole("button", { name: "Start Walkometer" }));

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.queryByRole("spinbutton")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Are you sure?" }));
    expect(screen.getByRole("spinbutton", { name: "Hours" })).not.toBeNull();
    expect(screen.getByRole("spinbutton", { name: "Minutes" })).not.toBeNull();
    expect(screen.queryByRole("button", { name: "Pause" })).toBeNull();
  });

  it("toggles between Pause and Resume", async () => {
    const user = userEvent.setup();
    render(<CircularCountdown />);

    screen.getByRole("spinbutton", { name: "Minutes" }).focus();
    await user.keyboard("{ArrowUp}");
    await user.click(screen.getByRole("button", { name: "Start Walkometer" }));
    await user.click(screen.getByRole("button", { name: "Pause" }));

    expect(screen.queryByRole("button", { name: "Pause" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Resume" }));

    expect(screen.getByRole("button", { name: "Pause" })).not.toBeNull();
    expect(screen.queryByRole("button", { name: "Resume" })).toBeNull();
  });
});
