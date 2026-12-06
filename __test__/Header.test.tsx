import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import Header from "../components/Header";

afterEach(() => {
  cleanup();
});

describe("Header", () => {
  it("displays Walkometer in the header", async () => {
    render(
      <Header />
    );
    expect(screen.getByText("Walkometer")).not.toBeNull()
  });
})