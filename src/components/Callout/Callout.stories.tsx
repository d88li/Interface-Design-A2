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
