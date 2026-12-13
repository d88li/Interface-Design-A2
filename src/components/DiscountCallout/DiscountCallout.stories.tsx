import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { DiscountCallout } from "./DiscountCallout";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=409-5182";

const meta = {
  title: "Components/DiscountCallout",
  component: DiscountCallout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A pink box that highlights a discount." } },
  },
  args: { children: "Get $200 USD in Airbnb credit after your stay" },
  // Figma frame width (409:5182 is 451 wide).
  decorators: [(Story) => <div style={{ width: 451 }}><Story /></div>],
} satisfies Meta<typeof DiscountCallout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 409:5182. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-discountcallout");
    await expect(root).toBeVisible();
    await expect(canvas.getByText("Get $200 USD in Airbnb credit after your stay")).toBeVisible();
    await expect(root.querySelector("svg")).toHaveAttribute("viewBox", "0 0 33.2441 31.8723");
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
