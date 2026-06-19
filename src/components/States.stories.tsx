import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState, Skeleton } from "./States";
import { Button } from "./Button";

const meta: Meta = { title: "Components/States" };
export default meta;
type Story = StoryObj;

export const Empty: Story = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <EmptyState title="No meals logged yet" action={<Button size="sm">Log a meal</Button>}>
        Your first entry starts today's totals.
      </EmptyState>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div style={{ maxWidth: 360, display: "grid", gap: 10 }}>
      <Skeleton height={28} width="60%" />
      <Skeleton height={16} />
      <Skeleton height={16} width="80%" />
    </div>
  ),
};
