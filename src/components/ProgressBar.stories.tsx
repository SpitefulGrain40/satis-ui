import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = { title: "Components/ProgressBar", component: ProgressBar };
export default meta;
type Story = StoryObj<typeof ProgressBar>;

function Row({ label, ...p }: { label: string } & React.ComponentProps<typeof ProgressBar>) {
  return (
    <div style={{ marginBottom: 16, maxWidth: 360 }}>
      <div style={{ fontSize: 12, color: "var(--satis-text-secondary)", marginBottom: 6 }}>{label}</div>
      <ProgressBar {...p} />
    </div>
  );
}

export const Ramp: Story = {
  name: "Graduated ramp + overflow",
  render: () => (
    <div>
      <Row label="45% → sage" value={45} target={100} />
      <Row label="78% → honey" value={78} target={100} />
      <Row label="96% → success" value={96} target={100} />
      <Row label="Calories 110% (ceiling) → red" value={110} target={100} metric="ceiling" />
      <Row label="Protein 130% (floor) → stays success" value={130} target={100} metric="floor" />
    </div>
  ),
};
