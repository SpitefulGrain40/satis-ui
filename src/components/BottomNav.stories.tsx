import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { BottomNav } from "./BottomNav";

const meta: Meta = { title: "Components/BottomNav" };
export default meta;
type Story = StoryObj;

export const Interactive: Story = {
  render: () => {
    const [active, setActive] = useState("food");
    return (
      <div style={{ maxWidth: 420 }}>
        <BottomNav activeId={active} onChange={setActive} />
        <p style={{ fontSize: 12, color: "var(--satis-text-dim)", marginTop: 12 }}>
          Active: {active}. Tap a tab — keyline animates under the word.
        </p>
      </div>
    );
  },
};
