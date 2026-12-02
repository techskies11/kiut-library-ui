<template>
  <ChartMetricContainer
    class="w-full min-h-0 self-start"
    :title="title"
    :subtitle="subtitle"
    :collapsible="false"
    :loading="loading"
  >
    <template #headerAside>
      <Select
        v-model="viewMode"
        :options="viewOptions"
        aria-label-trigger="First response breakdown"
        :show-option-check="false"
      />
    </template>
    <p
      v-if="error"
      class="m-0 px-1 py-8 text-center text-sm text-[var(--kiut-text-danger,var(--kiut-danger,#dc2626))]"
    >
      {{ errorMessage }}
    </p>
    <div
      v-else-if="!activePoints.length"
      class="flex min-h-[180px] items-center justify-center px-4 text-center text-sm text-[var(--kiut-text-secondary,#737373)]"
    >
      {{ emptyTitle }}
    </div>
    <div v-else class="flex w-full min-w-0 flex-col gap-4">
      <ChartLine :data="chartData" :options="chartOptions" :theme="theme" />
      <div
        v-if="summaryCards.length"
        class="grid grid-cols-2 gap-2 md:grid-cols-4"
      >
        <div
          v-for="card in summaryCards"
          :key="card.label"
          class="rounded-xl border border-[var(--kiut-border,#e5e5e5)] bg-[var(--kiut-bg-secondary,#fff)] px-3 py-2 dark:border-white/10 dark:bg-[#17171b]"
        >
          <p class="m-0 flex items-center gap-2 text-xs text-[var(--kiut-text-secondary,#737373)]">
            <span class="size-2 rounded-full" :style="{ background: card.color }" />
            {{ card.label }}
          </p>
          <p class="m-0 mt-1 text-sm font-semibold text-[var(--kiut-text-primary,#171717)] dark:text-white">
            {{ card.value }}
          </p>
        </div>
      </div>
    </div>
  </ChartMetricContainer>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import ChartLine from "../../Line/ChartLine.vue";
import ChartMetricContainer from "../../Utils/ChartMetricContainer/ChartMetricContainer.vue";
import Select, {
  type KiutSelectOption,
} from "../../../../components/Inputs/Select.vue";
import type { Theme } from "../../../../composables/useThemeDetection";

export interface FirstResponsePoint {
  date: string;
  avg_seconds: number | null;
}

export interface FirstResponseSeries {
  label: string;
  avg_seconds: number | null;
  by_day: FirstResponsePoint[];
}

const PALETTE = ["#5D4B93", "#3B82F6", "#10B981", "#F59E0B", "#EC4899", "#14B8A6"];

const props = withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    byDay?: FirstResponsePoint[];
    channels?: FirstResponseSeries[];
    agents?: FirstResponseSeries[];
    loading?: boolean;
    error?: boolean;
    errorMessage?: string;
    emptyTitle?: string;
    theme?: Theme;
    allLabel?: string;
    byChannelLabel?: string;
    byAgentLabel?: string;
  }>(),
  {
    subtitle: "",
    byDay: () => [],
    channels: () => [],
    agents: () => [],
    loading: false,
    error: false,
    errorMessage: "",
    emptyTitle: "",
    theme: undefined,
    allLabel: "All",
    byChannelLabel: "By Channel",
    byAgentLabel: "By Human Agent",
  },
);

type ViewMode = "all" | "channel" | "agent";

const viewMode = ref<ViewMode>("all");
const viewOptions = computed<KiutSelectOption<ViewMode>[]>(() => [
  { value: "all", label: props.allLabel },
  { value: "channel", label: props.byChannelLabel },
  { value: "agent", label: props.byAgentLabel },
]);

function formatDuration(seconds: number | null | undefined): string {
  if (seconds == null || Number.isNaN(seconds)) return "—";
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  if (minutes <= 0) return `${rest}s`;
  return `${minutes}m ${String(rest).padStart(2, "0")}s`;
}

const activeSeries = computed<FirstResponseSeries[]>(() => {
  if (viewMode.value === "channel") return props.channels;
  if (viewMode.value === "agent") return props.agents;
  return [
    {
      label: props.title,
      avg_seconds: null,
      by_day: props.byDay,
    },
  ];
});

const activePoints = computed(() =>
  activeSeries.value.flatMap((series) => series.by_day),
);

const labels = computed(() => {
  const dates = new Set<string>();
  for (const series of activeSeries.value) {
    for (const point of series.by_day) dates.add(point.date);
  }
  return [...dates].sort();
});

const chartData = computed(() => ({
  labels: labels.value,
  datasets: activeSeries.value.map((series, index) => {
    const color = PALETTE[index % PALETTE.length];
    const byDate = new Map(series.by_day.map((point) => [point.date, point.avg_seconds]));
    return {
      label: series.label,
      data: labels.value.map((day) => {
        const seconds = byDate.get(day);
        return seconds == null ? 0 : Math.round(seconds);
      }),
      borderColor: color,
      backgroundColor: color,
      tension: 0.3,
      fill: viewMode.value === "all",
    };
  }),
}));

const chartOptions = {
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label(context: { dataset: { label?: string }; parsed: { y: number | null } }) {
          const name = context.dataset.label ? `${context.dataset.label}: ` : "";
          return `${name}${formatDuration(context.parsed.y)}`;
        },
      },
    },
  },
  scales: {
    y: {
      ticks: {
        callback(value: string | number) {
          return formatDuration(Number(value));
        },
      },
    },
  },
};

const summaryCards = computed(() => {
  if (viewMode.value === "all") return [];
  return activeSeries.value.map((series, index) => ({
    label: series.label,
    value: formatDuration(series.avg_seconds),
    color: PALETTE[index % PALETTE.length],
  }));
});
</script>
