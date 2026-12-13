/* @ds-generated a3e816e435b9422a — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content." } },
  },
  args: { children: "Card" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

const FIGMA_DEFAULT_CARD = "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2494";
const FIGMA_SLEEP_CARD = "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2379";

/** Figma Card type = Default Card (238:2494), at Figma's 303px width. Grey placeholder until imageSrc is set. */
export const DefaultCard: Story = {
  parameters: { design: { type: "figma", url: FIGMA_DEFAULT_CARD } },
  args: {
    cardType: "default",
    children: undefined,
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    priceUnit: "night",
    rating: "4.91",
    href: "#listing",
    onFavoriteClick: fn(),
  },
  decorators: [(Story) => <div style={{ width: 303 }}><Story /></div>],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeVisible();
    const link = canvas.getByRole("link");
    const heart = canvas.getByRole("button", { name: "Save to wishlist" });
    await expect(link).toHaveAttribute("href", "#listing");

    await userEvent.click(heart);
    await expect(args.onFavoriteClick).toHaveBeenCalledTimes(1);

    heart.blur();
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.tab();
    await expect(heart).toHaveFocus();
    heart.blur();
  },
};

/** Figma Card type = Sleep Card (238:2379), at Figma's 319px width. */
export const SleepCard: Story = {
  parameters: { design: { type: "figma", url: FIGMA_SLEEP_CARD } },
  args: {
    cardType: "sleep",
    children: undefined,
    title: "Bedroom 2",
    description: "2 single beds",
  },
  decorators: [(Story) => <div style={{ width: 319 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeVisible();
    await expect(canvas.queryByRole("link")).toBeNull();
  },
};
