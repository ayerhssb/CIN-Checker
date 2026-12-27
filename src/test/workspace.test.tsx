import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ValidatorWorkspace } from "@/components/validator/ValidatorWorkspace";

describe("ValidatorWorkspace", () => {
  it("shows empty input feedback when validating with no input", () => {
    render(<ValidatorWorkspace />);
    fireEvent.click(screen.getByRole("button", { name: /validate identifiers/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /please enter at least one cin or llpin/i
    );
  });

  it("loads sample batch, validates, filters, expands details, and resets", () => {
    render(<ValidatorWorkspace />);

    fireEvent.click(screen.getByRole("button", { name: /load sample batch/i }));
    fireEvent.click(screen.getByRole("button", { name: /validate identifiers/i }));

    // Summary & table rendered
    expect(screen.getByText(/showing 8 of 8/i)).toBeInTheDocument();
    expect(screen.getAllByText("L17110MH1973PLC019786").length).toBeGreaterThan(0);
    expect(screen.getAllByText("AAA-1234").length).toBeGreaterThan(0);

    // Filter by Invalid
    fireEvent.click(screen.getByRole("button", { name: /^invalid$/i }));
    expect(screen.getByText(/showing 2 of 8/i)).toBeInTheDocument();

    // Reset filter to All
    fireEvent.click(screen.getByRole("button", { name: /^all$/i }));
    expect(screen.getByText(/showing 8 of 8/i)).toBeInTheDocument();

    // Expand first row details (desktop View button)
    const viewButtons = screen.getAllByRole("button", { name: /^view$/i });
    fireEvent.click(viewButtons[0]);
    expect(
      screen.getAllByText(/live mca verification was not performed/i).length
    ).toBeGreaterThan(0);

    // Reset asks for confirmation because batch is substantial
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /yes, clear all/i }));
    expect(
      screen.getByText(/ready to validate cin and llpin batches/i)
    ).toBeInTheDocument();
  });

  it("marks existing results stale after input changes and disables export actions", () => {
    render(<ValidatorWorkspace />);

    const textarea = screen.getByRole("textbox", {
      name: /cin and llpin identifiers/i,
    });
    fireEvent.change(textarea, { target: { value: "AAA-1234" } });
    fireEvent.click(screen.getByRole("button", { name: /validate identifiers/i }));

    fireEvent.change(textarea, { target: { value: "AAA-1234\nABC-5678" } });

    expect(
      screen.getByText(/results are from the previous validation/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /export csv/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /copy filtered/i })).toBeDisabled();
  });

  it("rejects lines longer than 100 characters before validation", () => {
    render(<ValidatorWorkspace />);

    const textarea = screen.getByRole("textbox", {
      name: /cin and llpin identifiers/i,
    });
    fireEvent.change(textarea, { target: { value: "A".repeat(101) } });

    expect(
      screen.getByText(/exceeds 100 characters/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /validate identifiers/i })
    ).toBeDisabled();
  });
});
