import type { Meta, StoryObj } from "@storybook/react";
import { Wordmark, Mark } from "./Logo";

const meta: Meta = { title: "Brand/Logo" };
export default meta;
type Story = StoryObj;

export const WordmarkSage: Story = {
  name: "Wordmark · sage",
  render: () => <Wordmark size={56} />,
};

export const WordmarkForest: Story = {
  name: "Wordmark · forest (light bg)",
  parameters: { backgrounds: { default: "light" } },
  render: () => <Wordmark size={56} tone="forest" />,
};

export const AppIcons: Story = {
  name: "App icon · primary & alt",
  render: () => (
    <div style={{ display: "flex", gap: 20 }}>
      <Mark size={96} variant="primary" />
      <Mark size={96} variant="alt" />
    </div>
  ),
};

export const IconScales: Story = {
  name: "App icon · scales",
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
      {[192, 96, 56, 48].map((s) => (
        <Mark key={s} size={s} variant="primary" />
      ))}
    </div>
  ),
};
