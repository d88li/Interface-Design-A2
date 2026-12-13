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
    logoHref: "#home",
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

/** Figma Type= Main Navigation (8:297). The logo links home; each button calls its own callback; Tab moves logo → search → host → language → menu. */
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

    const logo = canvas.getByRole("link", { name: "Airbnb" });
    await expect(logo).toHaveAttribute("href", "#home");

    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.tab();
    await expect(logo).toHaveFocus();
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

/** Revision 6: the bar sticks to the top of a tall page and stays above positioned content while scrolling. */
export const Sticky: Story = {
  args: { sticky: true },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div>
      <Navigation {...args} />
      <div data-testid="scroll-content" style={{ position: "relative", height: 2000 }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByTestId("ds-navigation");
    window.scrollTo(0, 600);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await expect(Math.round(bar.getBoundingClientRect().top)).toBe(0);
    const hit = document.elementFromPoint(20, 10);
    await expect(bar.contains(hit)).toBe(true);
    window.scrollTo(0, 0);
  },
};
