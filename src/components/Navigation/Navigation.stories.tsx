import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=8-297";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Main site navigation: logo, search pill, Become a Host, language and menu buttons." } },
  },
  args: {
    onSearchClick: fn(),
    onHostClick: fn(),
    onLanguageClick: fn(),
    onMenuClick: fn(),
  },
  // Figma draws the bar at 1440px wide on a white page.
  decorators: [
    (Story) => (
      <div style={{ width: 1440, background: "var(--color-bg)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma Type= Main Navigation (8:297). Each button calls its own callback; Tab moves search → host → language → menu. */
export const MainNavigation: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navigation");
    await expect(root).toBeVisible();

    const search = canvas.getByRole("button", { name: /anywhere/i });
    const host = canvas.getByRole("button", { name: "Become a Host" });
    const language = canvas.getByRole("button", { name: "Choose a language" });
    const menu = canvas.getByRole("button", { name: "Open menu" });

    await userEvent.click(search);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(host);
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);
    await userEvent.click(language);
    await expect(args.onLanguageClick).toHaveBeenCalledTimes(1);
    await userEvent.click(menu);
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);

    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.tab();
    await expect(search).toHaveFocus();
    await userEvent.tab();
    await expect(host).toHaveFocus();
    await userEvent.tab();
    await expect(language).toHaveFocus();
    await userEvent.tab();
    await expect(menu).toHaveFocus();
    // Leave the canvas in the Figma default look (no focus outline).
    menu.blur();
  },
};
