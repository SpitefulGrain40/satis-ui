import type { Meta, StoryObj } from "@storybook/react";
import { Card, Stat } from "./Card";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { ProgressBar } from "./ProgressBar";

const meta: Meta = { title: "Components/Card" };
export default meta;
type Story = StoryObj;

export const Data: Story = {
  render: () => (
    <Card eyebrow="Today" style={{ maxWidth: 240 }}>
      <Stat value="2,184" unit="kcal" />
      <div style={{ fontSize: 11, color: "var(--satis-text-secondary)", margin: "6px 0 14px" }}>98% of goal</div>
      <ProgressBar value={98} target={100} metric="ceiling" />
    </Card>
  ),
};

export const PR: Story = {
  render: () => (
    <Card eyebrow={<span style={{ color: "var(--satis-success)" }}>PR ★</span>} style={{ maxWidth: 240 }}>
      <div className="satis-card__title">Bench Press</div>
      <div style={{ fontSize: 13, color: "var(--satis-text-secondary)" }}>85kg × 5</div>
      <div style={{ marginTop: 12 }}><Badge tone="success">NEW PR</Badge></div>
    </Card>
  ),
};

export const Focus: Story = {
  render: () => (
    <Card accent eyebrow={<span style={{ color: "var(--satis-sage)" }}>Focus</span>} style={{ maxWidth: 240 }}>
      <div className="satis-card__title" style={{ fontWeight: 500 }}>Push session — 4 queued</div>
      <div style={{ marginTop: 14 }}><Button>Start workout</Button></div>
    </Card>
  ),
};
