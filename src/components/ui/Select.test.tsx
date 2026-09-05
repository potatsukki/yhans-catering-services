import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Select } from "./Select";

const options = [
  { value: "all", label: "All categories" },
  { value: "beef", label: "Beef", disabled: true },
  { value: "chicken", label: "Chicken" },
  { value: "dessert", label: "Desserts" },
];
function Example({ disabled = false }: { disabled?: boolean }) {
  const [value, setValue] = useState("all");
  return (
    <>
      <Select
        label="Category"
        value={value}
        onChange={setValue}
        options={options}
        disabled={disabled}
      />
      <button type="button">Next field</button>
    </>
  );
}

describe("Select", () => {
  it("selects an option and retains trigger focus", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("combobox", { name: "Category" });
    await user.click(trigger);
    expect(
      screen.getByRole("option", { name: "All categories" }),
    ).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("option", { name: "Desserts" }));
    expect(trigger).toHaveTextContent("Desserts");
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("skips disabled choices and cancels without changing the value", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("combobox");
    trigger.focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(trigger).toHaveTextContent("Chicken");
    await user.keyboard("{End}{Escape}");
    expect(trigger).toHaveTextContent("Chicken");
    expect(trigger).toHaveFocus();
    await user.keyboard("{Home}{Enter}");
    expect(trigger).toHaveTextContent("All categories");
  });

  it("supports typeahead, Tab dismissal and outside clicks", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("combobox");
    trigger.focus();
    await user.keyboard("des{Enter}");
    expect(trigger).toHaveTextContent("Desserts");
    await user.click(trigger);
    await user.tab();
    expect(screen.getByRole("button", { name: "Next field" })).toHaveFocus();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Next field" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("cannot open a disabled field", async () => {
    const user = userEvent.setup();
    render(<Example disabled />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("combobox")).toBeDisabled();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
