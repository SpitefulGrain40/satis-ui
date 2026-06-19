import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = { title: "Components/Input", component: Input };
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { label: "Body weight", placeholder: "e.g. 102.4 kg" } };
export const WithError: Story = {
  args: { label: "Target date", defaultValue: "32/13/2026", error: "Not a valid date" },
};
