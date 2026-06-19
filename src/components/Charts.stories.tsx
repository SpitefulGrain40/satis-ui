import type { Meta, StoryObj } from "@storybook/react";
import { BarChart, TrendChart, MultiSeriesChart } from "./Charts";

const meta: Meta = { title: "Charts" };
export default meta;
type Story = StoryObj;

export const WeeklyBars: Story = {
  name: "Weekly bars (state colouring)",
  render: () => (
    <div className="satis-chartcard" style={{ maxWidth: 620 }}>
      <div className="satis-eyebrow" style={{ marginBottom: 12 }}>Protein · this week · 160g target</div>
      <BarChart
        target={160}
        standoutIndex={4}
        data={[
          { label: "M", value: 194 },
          { label: "T", value: 150 },
          { label: "W", value: 204 },
          { label: "T", value: 124 },
          { label: "F", value: 208 },
          { label: "S", value: 178 },
          { label: "S", value: 104 },
        ]}
      />
    </div>
  ),
};

export const Trend: Story = {
  name: "Trend line (slate)",
  render: () => (
    <div className="satis-chartcard" style={{ maxWidth: 620 }}>
      <div className="satis-eyebrow" style={{ marginBottom: 12 }}>Weight · 30 days</div>
      <TrendChart color="slate" values={[104, 103.6, 103.8, 103.1, 103.3, 102.7, 102.9, 102.4, 102.6, 102.1, 102.3, 102.4]} labels={["May 14", "May 28", "Jun 11"]} />
    </div>
  ),
};

export const MultiSeries: Story = {
  name: "Multi-series (slate + moss)",
  render: () => (
    <div className="satis-chartcard" style={{ maxWidth: 620 }}>
      <div className="satis-eyebrow" style={{ marginBottom: 12 }}>Body composition · 30 days</div>
      <MultiSeriesChart
        series={[
          { name: "Weight", color: "slate", values: [104, 103.4, 103.6, 102.8, 103, 102.3, 102.5] },
          { name: "Lean", color: "moss", values: [78, 78.2, 78.4, 78.3, 78.6, 78.5, 78.8] },
        ]}
      />
    </div>
  ),
};
