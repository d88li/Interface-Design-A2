import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { BreadcrumbTrail } from "./BreadcrumbTrail";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=409-5181";

const meta = {
  title: "Components/BreadcrumbTrail",
  component: BreadcrumbTrail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "The trail of pages leading to the current page." } },
  },
  args: {
    items: [
      { label: "Home", href: "#home" },
      { label: "Listing Detail", onSelect: fn() },
      { label: "Booking Confirmation" },
    ],
  },
} satisfies Meta<typeof BreadcrumbTrail>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 409:5181. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-breadcrumbtrail");
    await expect(root).toBeVisible();
    const home = canvas.getByRole("link");
    await expect(home).toHaveAttribute("href", "#home");
    const current = root.querySelector('[aria-current="page"]');
    await expect(current).not.toBeNull();
    await expect(root.querySelectorAll("svg")).toHaveLength(2);
  },
};

/** Keyboard: Tab reaches "Home", then "Listing Detail"; the current page is not a stop. */
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const home = canvas.getByRole("link");
    const listing = canvas.getByRole("button");
    await userEvent.tab();
    await expect(home).toHaveFocus();
    await userEvent.tab();
    await expect(listing).toHaveFocus();
    await userEvent.click(listing);
    listing.blur();
  },
};
