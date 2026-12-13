import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PaymentCard } from "./PaymentCard";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=406-5138";

const meta = {
  title: "Components/PaymentCard",
  component: PaymentCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "One numbered checkout step with options to choose from." } },
  },
  args: {
    step: 1,
    title: "Choose when to pay",
    options: [
      { value: "now", label: "Pay $2,000 USD now" },
      {
        value: "klarna",
        label: "Pay in 4 payments with Klarna",
        description: "4 payments of $500 every 2 weeks for 6 weeks. Interest free.",
        linkLabel: "More Info",
      },
    ],
    defaultSelected: "now",
    actionLabel: "Next",
    onSelectedChange: fn(),
    onAction: fn(),
  },
  // Figma frame width (406:5138 is 451 wide).
  decorators: [(Story) => <div style={{ width: 451 }}><Story /></div>],
} satisfies Meta<typeof PaymentCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 406:5138: the radios work as a pair. */
export const ChooseWhenToPay: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-paymentcard")).toBeVisible();
    const [now, klarna] = canvas.getAllByRole("radio");
    if (!now || !klarna) throw new Error("expected two radios");
    await expect(now).toBeChecked();
    await userEvent.click(klarna);
    await expect(klarna).toBeChecked();
    await expect(now).not.toBeChecked();
    await expect(args.onSelectedChange).toHaveBeenCalledWith("klarna");
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("More Info")).toBeVisible();
    // Back to Figma's state: "Pay $2,000 USD now" selected, nothing focused.
    await userEvent.click(now);
    await expect(now).toBeChecked();
    (document.activeElement as HTMLElement | null)?.blur();
  },
};

/** Figma 357:4723: the outlined "2. Add a payment method" card (title only). */
export const Outlined: Story = {
  args: { appearance: "outlined", step: 2, title: "Add a payment method", options: undefined, actionLabel: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Add a payment method")).toBeVisible();
    await expect(canvas.queryByRole("radio")).toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
