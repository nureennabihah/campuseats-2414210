import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import CheckoutForm from "./components/CheckoutForm.jsx";

describe("CheckoutForm", () => {
  it("displays validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    const onPlaceOrder = vi.fn();

    render(<CheckoutForm onPlaceOrder={onPlaceOrder} />);

    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(
      screen.getByText("Enter your name (at least 3 characters)."),
    ).toBeInTheDocument();

    expect(screen.getByText("Choose your mahallah.")).toBeInTheDocument();
    expect(onPlaceOrder).not.toHaveBeenCalled();
  });

  it("submits the form when all details are valid", async () => {
    const user = userEvent.setup();
    const onPlaceOrder = vi.fn();

    render(<CheckoutForm onPlaceOrder={onPlaceOrder} />);

    await user.type(screen.getByLabelText("Name"), "Ali");
    await user.selectOptions(screen.getByLabelText("Mahallah"), "Ali");
    await user.type(screen.getByLabelText("Pickup Time"), "12:00");

    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(onPlaceOrder).toHaveBeenCalledWith({
      name: "Ali",
      mahallah: "Ali",
      pickupTime: "12:00",
    });
  });
});
