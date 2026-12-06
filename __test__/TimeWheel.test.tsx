import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import TimeWheel from "../components/TimeWheel";

afterEach(() => {
  cleanup();
});

describe("TimeWheel", () => {
  it("increases hours with Arrow Up", async () => {
    const user = userEvent.setup();
    const setHours = vi.fn();

    render(
      <>
        <span id="hours-label">Hours</span>

        <TimeWheel
          labelledBy="hours-label"
          count={24}
          initialValue={0}
          onChange={setHours}
        />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Hours" });
    wheel.focus();
    await user.keyboard("{ArrowUp}");
    expect(setHours).toHaveBeenCalledWith(1);
  });
  it("increases minutes with Arrow Up", async () => {
    const user = userEvent.setup();
    const setMinutes = vi.fn();

    render(
      <>
        <span id="minutes-label">Minutes</span>

        <TimeWheel
          labelledBy="minutes-label"
          count={60}
          initialValue={0}
          onChange={setMinutes}
        />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Minutes" });
    wheel.focus();
    await user.keyboard("{ArrowUp}");
    expect(setMinutes).toHaveBeenCalledWith(1);
  });
  it("does not increase the hours above 23", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <>
        <span id="hours-label">Hours</span>

        <TimeWheel
          labelledBy="hours-label"
          count={24}
          initialValue={23}
          onChange={onChange}
        />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Hours" });
    wheel.focus();
    await user.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith(23);
    expect(wheel.getAttribute("aria-valuenow")).toBe("23");
  });
  it("does not increase the minutes above 59", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="minutes-label">Minutes</span>

        <TimeWheel
          labelledBy="minutes-label"
          count={60}
          initialValue={59}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Minutes" });
    wheel.focus();
    await user.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith(59);
    expect(wheel.getAttribute("aria-valuenow")).toBe("59");
  });
  it("updates the selected minute from 5 to 6", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="minutes-label">Minutes</span>

        <TimeWheel
          labelledBy="minutes-label"
          count={60}
          initialValue={5}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Minutes" });
    wheel.focus();
    await user.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith(6);
    expect(wheel.getAttribute("aria-valuenow")).toBe("6");
  });
  it("updates the selected hour from 12 to 11", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="hours-label">Hours</span>

        <TimeWheel
          labelledBy="hours-label"
          count={24}
          initialValue={12}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Hours" });
    wheel.focus();
    await user.keyboard("{ArrowDown}");
    expect(onChange).toHaveBeenLastCalledWith(11);
    expect(wheel.getAttribute("aria-valuenow")).toBe("11");
  });
  it("does not decrease hours below zero", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="hours-label">Hours</span>

        <TimeWheel
          labelledBy="hours-label"
          count={24}
          initialValue={0}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Hours" });
    wheel.focus();
    await user.keyboard("{ArrowDown}");
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(wheel.getAttribute("aria-valuenow")).toBe("0");
  });
  it("selects 0 when the user presses Home", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="minutes-label">Minutes</span>

        <TimeWheel
          labelledBy="minutes-label"
          count={60}
          initialValue={12}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Minutes" });
    wheel.focus();
    await user.keyboard("{Home}");
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(wheel.getAttribute("aria-valuenow")).toBe("0");
  });
  it("selects 59 when the user presses End", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(
      <>
        <span id="minutes-label">Minutes</span>

        <TimeWheel
          labelledBy="minutes-label"
          count={60}
          initialValue={12}
          onChange={onChange}
          />
      </>,
    );
    const wheel = screen.getByRole("spinbutton", { name: "Minutes" });
    wheel.focus();
    await user.keyboard("{End}");
    expect(onChange).toHaveBeenLastCalledWith(59);
    expect(wheel.getAttribute("aria-valuenow")).toBe("59");
  });
});
