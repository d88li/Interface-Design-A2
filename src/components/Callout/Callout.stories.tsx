import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=235-2640";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A static box that highlights one fact about a listing." } },
  },
  args: {
    title: "This is a rare find.",
    children: "Hope’s place on Airbnb is usually fully booked.",
  },
  // Figma frame width (235:2640 is 349 wide); the callout itself fills its container.
  decorators: [(Story) => <div style={{ width: 349 }}><Story /></div>],
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 235:2640 Property 1=Property Highlight. */
export const PropertyHighlight: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const callout = canvas.getByTestId("ds-callout");
    await expect(callout).toHaveTextContent("This is a rare find. Hope’s place on Airbnb is usually fully booked.");
    await expect(callout.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    // Static: nothing inside takes keyboard focus.
    await userEvent.tab();
    await expect(callout.contains(document.activeElement)).toBe(false);
  },
};

/** Figma 357:4728: clock icon. */
export const Clock: Story = {
  args: {
    icon: "clock",
    title: "This is a popular find.",
    children: "Hope’s place on Airbnb is being browsed by other guests.",
  },
  // Figma frame width (357:4728 is 477 wide).
  decorators: [(Story) => <div style={{ width: 477 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const callout = within(canvasElement).getByTestId("ds-callout");
    await expect(callout).toHaveTextContent("This is a popular find.");
    await expect(callout.querySelector("svg circle")).toHaveAttribute("r", "15.25");
  },
};

/** Tag icon (my-assets/icons/Icon Tags.svg), as used on the Booking Confirmation page. */
export const Tag: Story = {
  args: {
    icon: "tag",
    title: "Get $200 USD in Airbnb credit after your stay",
    children: undefined,
  },
  play: async ({ canvasElement }) => {
    const callout = within(canvasElement).getByTestId("ds-callout");
    await expect(callout.querySelector("svg")).toHaveAttribute("viewBox", "0 0 33 33");
  },
};
