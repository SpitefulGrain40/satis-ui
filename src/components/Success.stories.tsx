import type { Meta, StoryObj } from "@storybook/react";
import { CompletionItem, GoalHitCard, Milestone, Check } from "./Success";

const meta: Meta = { title: "Components/Success" };
export default meta;
type Story = StoryObj;

export const Treatments: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 520 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <Check />
        <CompletionItem>Morning workout</CompletionItem>
        <CompletionItem done={false}>Evening walk</CompletionItem>
      </div>
      <GoalHitCard value={<span>100<span className="satis-unit">% protein</span></span>} />
      <Milestone>Bench Press 85kg</Milestone>
    </div>
  ),
};
