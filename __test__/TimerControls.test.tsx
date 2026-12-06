import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import TimerControls from "../components/TimerControls";

afterEach(() => {
  cleanup();
});

describe("TimerControls", () => {
  it("calls the pause handler when the user clicks pause", async () => {
    const user = userEvent.setup();
    const onTogglePause = vi.fn();

    render(
      <TimerControls
        isPlaying={true}
        isComplete={false}
        askToStop={false}
        onTogglePause={onTogglePause}
        onAskToStop={vi.fn()}
        onStop={vi.fn()}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Pause" }));

    expect(onTogglePause).toHaveBeenCalledTimes(1);
  });

  it("calls the resume handler when the user clicks resume", async () => {
    const user = userEvent.setup();
    const onTogglePause = vi.fn();

    render(
      <TimerControls
        isPlaying={false}
        isComplete={false}
        askToStop={false}
        onTogglePause={onTogglePause}
        onAskToStop={vi.fn()}
        onStop={vi.fn()}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Resume" }));

    expect(onTogglePause).toHaveBeenCalledTimes(1);
  });

  it("calls the askToStop handler when the user clicks Reset", async () => {
    const user = userEvent.setup();
    const handleAskToStop = vi.fn();

    render(
      <TimerControls
        isPlaying={true}
        isComplete={false}
        askToStop={false}
        onTogglePause={vi.fn()}
        onAskToStop={handleAskToStop}
        onStop={vi.fn()}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(handleAskToStop).toHaveBeenCalledTimes(1);
  });

  it("calls the stop timer handler when the user clicks Are you sure", async () => {
    const user = userEvent.setup();
    const stopTimer = vi.fn();

    render(
      <TimerControls
        isPlaying={true}
        isComplete={false}
        askToStop={true}
        onTogglePause={vi.fn()}
        onAskToStop={vi.fn()}
        onStop={stopTimer}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Are you sure?" }));

    expect(stopTimer).toHaveBeenCalledTimes(1);
  });

  it("shows only Start a new timer when the countdown ends", () => {
    render(
      <TimerControls
        isPlaying={false}
        isComplete={true}
        askToStop={false}
        onTogglePause={vi.fn()}
        onAskToStop={vi.fn()}
        onStop={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Start a new timer" }),
    ).not.toBeNull();

    expect(screen.getAllByRole("button")).toHaveLength(1);
  });
});
