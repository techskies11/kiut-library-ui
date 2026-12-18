<template>
  <ChartMetricContainer
    :title="normalizedData.airline_name || 'AWS Cost'"
    subtitle="AWS vs Allocated costs over time"
    :collapsible="false"
    :loading="loading"
  >
    <div class="flex w-full shrink-0 flex-col min-h-0 font-[family-name:var(--kiut-font-ui,'Inter',ui-sans-serif,system-ui,sans-serif)]">
      <!-- Chart + totals -->
      <div v-if="normalizedData.daily.length > 0" class="flex w-full shrink-0 flex-col min-h-0">
        <div class="flex h-[230px] max-h-[230px] w-full shrink-0 flex-col min-h-0 mb-4">
          <ChartLine class="h-full min-h-0 w-full" :data="chartData" :options="chartOptions" />
        </div>
        <div class="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <CardInfo
            :color="colors.primaryLight"
            title="Total Allocated"
            :value="useCostCurrencyFormat(normalizedData.total_allocated_cost)"
          />
          <CardInfo
            color="#FF9900"
            title="Total AWS"
            :value="useCostCurrencyFormat(normalizedData.total_cost)"
          />
        </div>
      </div>

      <!-- Empty -->
      <section v-else class="flex min-h-[280px] w-full items-center justify-center">
        <div class="max-w-[360px] text-center">
          <div
            class="mx-auto mb-5 inline-flex h-20 w-20 items-center justify-center rounded-[20px] bg-[var(--kiut-bg-empty-icon,rgba(139,92,246,0.12))]"
          >
            <ChartBarIcon class="h-10 w-10 text-[var(--kiut-primary,var(--kiut-primary))]" />
          </div>
          <p class="mb-2 text-lg font-semibold tracking-tight text-[var(--kiut-text-primary,#171717)] dark:text-[var(--kiut-text-primary,#e5e5e5)]">
            Sin datos de costos
          </p>
          <p class="m-0 text-sm leading-relaxed text-[var(--kiut-text-secondary,#737373)] dark:text-[var(--kiut-text-secondary,#a3a3a3)]">
            No se encontró información para el periodo seleccionado. Intenta ajustar el rango de fechas.
          </p>
        </div>
      </section>
    </div>
  </ChartMetricContainer>
</template>

<script setup>
import { computed, toRef } from 'vue'
import ChartLine from '../../Line/ChartLine.vue'
import ChartMetricContainer from '../../Utils/ChartMetricContainer/ChartMetricContainer.vue'
import CardInfo from '../../Utils/CardInfo/CardInfo.vue'
import { useCostCurrencyFormat } from '../../../../plugins/numberFormat'
import { ChartBarIcon } from '@heroicons/vue/24/outline'
import { useThemeDetection } from '../../../../composables/useThemeDetection'
import { chartFontFamily } from '../../chartInterFont'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      airline_name: '',
      start_date: '',
      end_date: '',
      daily: [],
      total_allocated_cost: 0,
      total_cost: 0,
      total_conversations: 0,
      total_airline_conversations: 0,
    }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
  theme: {
    type: String,
    default: undefined,
  },
})

const { isDark, colors } = useThemeDetection(toRef(props, 'theme'))

// Normalize data: support both API shape (daily[]) and flattened shape (days + *Series)
const normalizedData = computed(() => {
  const d = props.data ?? {}
  const daily = d.daily
  const days = d.days
  const hasDaily = Array.isArray(daily) && daily.length > 0
  const hasSeries =
    Array.isArray(days) &&
    days.length > 0 &&
    Array.isArray(d.allocatedCostSeries) &&
    d.allocatedCostSeries.length === days.length

  let dailyList = []
  if (hasDaily) {
    dailyList = daily
  } else if (hasSeries) {
    dailyList = days.map((date, i) => ({
      date,
      allocated_cost: d.allocatedCostSeries[i] ?? 0,
      aws_cost: d.awsCostSeries[i] ?? 0,
      airline_conversations: d.airlineConversationsSeries[i] ?? 0,
    }))
  }

  return {
    daily: dailyList,
    total_allocated_cost: d.total_allocated_cost ?? d.totalAllocated ?? 0,
    total_cost: d.total_cost ?? d.total ?? 0,
    total_conversations: d.total_conversations ?? d.totalConversations ?? 0,
    total_airline_conversations: d.total_airline_conversations ?? d.totalAirlineConversations ?? 0,
    airline_name: d.airline_name,
  }
})

const chartData = computed(() => {
  const daily = normalizedData.value.daily
  const labels = daily.map((d) => d.date)
  return {
    labels,
    datasets: [
      {
        label: 'Allocated Cost',
        data: daily.map((d) => d.allocated_cost),
        borderColor: colors.value.primaryLight,
        backgroundColor: isDark.value ? 'rgba(198, 125, 255, 0.15)' : 'rgba(198, 125, 255, 0.08)',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'AWS Cost',
        data: daily.map((d) => d.aws_cost),
        borderColor: '#FF9900',
        backgroundColor: 'transparent',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: false,
        yAxisID: 'y',
      },
      {
        label: 'Airline Conv.',
        data: daily.map((d) => d.airline_conversations),
        borderColor: colors.value.info,
        backgroundColor: isDark.value ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        yAxisID: 'y1',
      },
    ],
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  layout: {
    padding: {
      top: 6,
      bottom: 4,
      left: 0,
      right: 4,
    },
  },
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    tooltip: {
      padding: 12,
      backgroundColor: colors.value.tooltipBg,
      titleColor: colors.value.tooltipText,
      bodyColor: colors.value.tooltipText,
      borderColor: colors.value.tooltipBorder,
      borderWidth: 1,
      cornerRadius: 12,
      displayColors: true,
      usePointStyle: true,
      callbacks: {
        label(context) {
          const prefix = context.dataset.label ? `${context.dataset.label}: ` : ''
          const v = context.parsed.y
          if (context.dataset.yAxisID === 'y') {
            return prefix + useCostCurrencyFormat(v)
          }
          return prefix + String(v)
        },
      },
    },
  },
  scales: {
    y: {
      type: 'linear',
      display: true,
      position: 'left',
      grid: {
        color: colors.value.gridLines,
        drawBorder: false,
      },
      ticks: {
        color: colors.value.textSecondary,
        font: { family: chartFontFamily(), size: 10 },
        callback: (val) => useCostCurrencyFormat(val),
      },
    },
    y1: {
      type: 'linear',
      display: true,
      position: 'right',
      grid: { display: false },
      ticks: {
        color: colors.value.textSecondary,
        font: { family: chartFontFamily(), size: 10 },
      },
    },
    x: {
      grid: { display: false },
      ticks: {
        color: colors.value.textSecondary,
        font: { family: chartFontFamily(), size: 10 },
      },
    },
  },
}))
</script>
