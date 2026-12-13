/* @ds-generated c35c6b0141461eed — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/?node-id=0-4856";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "m", hasIcon: false, loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s", "full", "small"] },
    hasIcon: { control: "boolean" },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const HasIcon: Story = { args: { hasIcon: true } };

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary","secondary","outline","tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l","m","s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* ── Figma "Primary Buttons" (238:2153) ───────────────────────────────────────
   Size=Full Width / Small. Hover·Pressed·Focus are CSS states, Disabled is the native
   attribute and Loading is the `loading` prop. Full Width sits in a 520-wide frame like Figma. */

const PRIMARY_BUTTONS_URL =
  "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/Airbnb-UI-Kit--Community-?node-id=238-2153";

const FigmaFrame: Decorator = (Story) => (
  <div style={{ width: 520 }}>
    <Story />
  </div>
);

/** Figma 238:2164 State=Default, Size=Full Width. */
export const PrimaryFullWidth: Story = {
  args: { size: "full" },
  decorators: [FigmaFrame],
  parameters: { design: { type: "figma", url: PRIMARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await expect(button.getBoundingClientRect().width).toBe(520);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    button.blur(); // leave the canvas showing State=Default, not Focus
  },
};

/** Figma 238:2166 State=Default, Size=Small. */
export const PrimarySmall: Story = {
  args: { size: "small" },
  parameters: { design: { type: "figma", url: PRIMARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    button.blur(); // leave the canvas showing State=Default, not Focus
  },
};

/** Figma 238:2180 / 238:2183 State=Focus — reached with the keyboard (Tab). */
export const FocusPrimary: Story = {
  parameters: { controls: { disable: true }, design: { type: "figma", url: PRIMARY_BUTTONS_URL } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, width: 520, justifyItems: "start" }}>
      <Button {...args} size="full">Button</Button>
      <Button {...args} size="small">Button</Button>
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const [full, small] = within(canvasElement).getAllByTestId("ds-button");
    for (const button of [full, small]) {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await expect(button).toHaveStyle({
        boxShadow: "rgb(211, 211, 211) 0px 0px 0px 2px inset, rgb(34, 34, 34) 0px 0px 0px 4px",
      });
    }
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2186 / 238:2158 State=Disabled. */
export const PrimaryDisabled: Story = {
  parameters: { controls: { disable: true }, design: { type: "figma", url: PRIMARY_BUTTONS_URL } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, width: 520, justifyItems: "start" }}>
      <Button {...args} size="full" disabled>Button</Button>
      <Button {...args} size="small" disabled>Button</Button>
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    for (const button of within(canvasElement).getAllByTestId("ds-button")) {
      await expect(button).toBeDisabled();
      await expect(button).toHaveStyle({ backgroundColor: "rgb(221, 221, 221)", color: "rgb(255, 255, 255)" });
      await userEvent.click(button);
    }
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Figma 238:2168 / 238:2174 State=Loading. */
export const PrimaryLoading: Story = {
  parameters: { controls: { disable: true }, design: { type: "figma", url: PRIMARY_BUTTONS_URL } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, width: 520, justifyItems: "start" }}>
      <Button {...args} size="full" loading>Button</Button>
      <Button {...args} size="small" loading>Button</Button>
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    for (const button of within(canvasElement).getAllByTestId("ds-button")) {
      await expect(button).toHaveAttribute("aria-busy", "true");
      await expect(button).toHaveAccessibleName("Button");
      await expect(button).toHaveStyle({ backgroundColor: "rgb(221, 221, 221)" });
      await expect(button.querySelectorAll("circle")).toHaveLength(3);
      await userEvent.click(button);
    }
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

const SECONDARY_BUTTONS_URL = "https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2188";

/** Figma 238:2223 Secondary Buttons State=Default, Size=Small. Hover and Pressed look the same in Figma. */
export const SecondarySmall: Story = {
  args: { variant: "secondary", size: "small" },
  parameters: { design: { type: "figma", url: SECONDARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await expect(button).toHaveStyle({ backgroundColor: "rgb(34, 34, 34)", color: "rgb(255, 255, 255)" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    button.blur(); // leave the canvas showing State=Default, not Focus
  },
};

/** Figma 238:2253 Secondary Buttons State=Focus — reached with the keyboard (Tab). */
export const FocusSecondary: Story = {
  args: { variant: "secondary", size: "small" },
  parameters: { controls: { disable: true }, design: { type: "figma", url: SECONDARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveStyle({
      boxShadow: "rgb(211, 211, 211) 0px 0px 0px 2px inset, rgb(34, 34, 34) 0px 0px 0px 4px",
    });
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2229 Secondary Buttons State=Disabled. */
export const SecondaryDisabled: Story = {
  args: { variant: "secondary", size: "small", disabled: true },
  parameters: { controls: { disable: true }, design: { type: "figma", url: SECONDARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await expect(button).toHaveStyle({ backgroundColor: "rgb(221, 221, 221)", color: "rgb(255, 255, 255)" });
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Figma 238:2231 Secondary Buttons State=Loading — dark fill with the dots. */
export const SecondaryLoading: Story = {
  args: { variant: "secondary", size: "small", loading: true },
  parameters: { controls: { disable: true }, design: { type: "figma", url: SECONDARY_BUTTONS_URL } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId("ds-button");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAccessibleName("Button");
    await expect(button).toHaveStyle({ backgroundColor: "rgb(34, 34, 34)" });
    await expect(button.querySelectorAll("circle")).toHaveLength(3);
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    button.blur(); // leave the canvas showing State=Loading, not Focus
  },
};

/* Figma 의 State variant(hover, pressed, disabled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
