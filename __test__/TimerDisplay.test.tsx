import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import TimerDisplay from "../components/TimerDisplay";

afterEach(() => {
  cleanup();
});

describe("TimerDisplay", () => {
  it("shows Done when no time remains", async () => {
    render(
      <TimerDisplay remainingTime={0} />
    );
    expect(screen.getByText("Done")).not.toBeNull()
    expect(screen.queryByText("Remaining")).toBeNull()
  });
  it("formats 90 seconds as 1:30", () => {
    render(
      <TimerDisplay remainingTime={90} />
    );
    expect(screen.getByText("1:30")).not.toBeNull()
    expect(screen.queryByText("Done")).toBeNull()
  });
  it("formats 5405 seconds as 1:30:05", () => {
    render(
      <TimerDisplay remainingTime={5405} />
    );
    expect(screen.getByText("1:30:05")).not.toBeNull()
    expect(screen.queryByText("Done")).toBeNull()
  });
  it("starts pulsing at 15 seconds", () => {
    render(
      <TimerDisplay remainingTime={15} />
    );
    const seconds = screen.getByText("15")
    expect(seconds.classList.contains("timer-pulse")).toBe(true)
  });
  it("doesn't pulse when more than 15 seconds remain", () => {
    render(
      <TimerDisplay remainingTime={16} />
    );
    expect(screen.getByText("0:16")).not.toBeNull();
    expect(screen.queryByText("16")).toBeNull();
  });
});
