import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = { title: "Components/Badge", component: Badge };
export default meta;
type Story = StoryObj<typeof Badge>;

export const All: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge tone="success">NEW PR</Badge>
      <Badge tone="sage">ON TRACK</Badge>
      <Badge tone="honey">DUE</Badge>
      <Badge tone="clay">OVER</Badge>
      <Badge tone="slate">RESTING</Badge>
    </div>
  ),
};
