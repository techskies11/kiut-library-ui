import type { Meta, StoryObj } from "@storybook/vue3";
import HumanFirstResponseTime from "./HumanFirstResponseTime.vue";

const meta = {
  title: "Charts/BusinessMetrics/HumanFirstResponseTime",
  component: HumanFirstResponseTime,
  tags: ["autodocs"],
  decorators: [
    () => ({
      template:
        '<div class="box-border w-full max-w-3xl px-2 py-4"><story /></div>',
    }),
  ],
} satisfies Meta<typeof HumanFirstResponseTime>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Avg First Response Time",
    subtitle: "Average time until the first reply to the customer",
    byDay: [
      { date: "2026-02-01", avg_seconds: 100 },
      { date: "2026-02-09", avg_seconds: 95 },
      { date: "2026-02-18", avg_seconds: 110 },
    ],
    channels: [
      {
        label: "WhatsApp",
        avg_seconds: 108,
        by_day: [
          { date: "2026-02-01", avg_seconds: 100 },
          { date: "2026-02-09", avg_seconds: 108 },
        ],
      },
    ],
    agents: [],
    loading: false,
    error: false,
    emptyTitle: "No first replies in this range.",
    errorMessage: "Unable to load first response time.",
  },
};
