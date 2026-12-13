/* @ds-generated bdf1c6cef5079ffb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Link (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";
import type { LinkProps } from "./Link";

const FIGMA_URL = "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2309";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { href: "#", children: "Cleaning fee", variant: "subtle", size: "md", disabled: false, external: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["subtle", "legal"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    icon: { control: "boolean" },
    disabled: { control: "boolean" },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 238:2325 — Subtle · Medium · Icon Off. */
export const SubtleMedium: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toHaveAttribute("href", "#");
  },
};

/** Figma 238:2314 — Subtle · Medium · Icon On. */
export const SubtleMediumIcon: Story = {
  args: { children: "Show more", icon: true },
};

/** Figma 238:2310 — Subtle · Small. */
export const SubtleSmall: Story = {
  args: { children: "Show", size: "sm" },
};

/** Figma 238:2329 — Legal · Small. */
export const LegalSmall: Story = {
  args: { children: "Terms of Service", variant: "legal", size: "sm" },
};

/** Figma State=Focus (238:2312, 238:2327, 238:2319, 238:2331): Tab to each link and check its ring. */
export const Focus: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Link href="#" size="sm">Show</Link>
      <Link href="#">Cleaning fee</Link>
      <Link href="#" icon>Show more</Link>
      <Link href="#" variant="legal">Terms of Service</Link>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getAllByTestId("ds-link");
    const rings = ["rgb(34, 34, 34)", "rgb(34, 34, 34)", "rgb(34, 34, 34)", "rgb(0, 76, 196)"];
    for (const [i, link] of links.entries()) {
      await userEvent.tab();
      await expect(link).toHaveFocus();
      await expect(getComputedStyle(link, "::after").borderTopColor).toBe(rings[i]);
    }
    links[links.length - 1]?.blur();
  },
};

/** Code feature (not in Figma): a disabled link has no address and is announced as disabled. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByTestId("ds-link");
    await expect(link).not.toHaveAttribute("href");
    await expect(link).toHaveAttribute("aria-disabled", "true");
  },
};

export const External: Story = { args: { external: true } };

/** Every Figma variant (Default) side by side, to compare with Figma. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <Link href="#" size="sm">Show</Link>
      <Link href="#">Cleaning fee</Link>
      <Link href="#" icon>Show more</Link>
      <Link href="#" variant="legal">Terms of Service</Link>
    </div>
  ),
};

// Figma has no Legal Medium and no chevron on Small or Legal links (plan Q-04): these must not compile.
// @ts-expect-error legal links are small only
const legalMedium: LinkProps = { variant: "legal", size: "md" };
// @ts-expect-error the chevron exists only on subtle medium links
const smallWithIcon: LinkProps = { size: "sm", icon: true };
void legalMedium;
void smallWithIcon;
