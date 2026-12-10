<template>
  <CardMetric
    :label="label"
    :value="formattedMean"
    :tooltip="tooltip"
    :loading="loading"
    :theme="theme"
    ref="cardMetricRef"
  >
    <template #icon>
      <slot name="icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 6v12" />
          <path
            d="M15 9.5c0-1.38-1.12-2.5-2.5-2.5S10 8.12 10 9.5s1.12 2.5 3.5 2.5 3.5 1.12 3.5 2.5-1.12 2.5-3.5 2.5-3.5-1.12-3.5-2.5"
          />
        </svg>
      </slot>
    </template>

    <template #headerAside>
      <div
        v-if="hasPreviousData"
        :class="['change-badge', invertedBadgeClass, { 'change-badge--dark': isDark }]"
      >
        {{ changeLabel }}
      </div>
    </template>

    <template #value>
      <span class="metric-value">{{ formattedMean }}</span>
    </template>
  </CardMetric>
</template>

<script setup lang="ts">
import { computed, ref, toRef } from 'vue'
import CardMetric from '../../Utils/CardMetric/CardMetric.vue'
import { useThemeDetection, type Theme } from '../../../../composables/useThemeDetection'

const DEFAULT_LABEL = 'Avg cost per conversation'
const DEFAULT_TOOLTIP =
  'Average LLM cost per conversation for the selected period.'

const props = withDefaults(
  defineProps<{
    mean?: number
    previousMean?: number | null
    /** @deprecated Min daily is no longer shown in the compact card layout. */
    minDaily?: number
    /** @deprecated Peak day is no longer shown in the compact card layout. */
    peakDay?: string
    /** @deprecated Peak day is no longer shown in the compact card layout. */
    peakDayValue?: number
    label?: string
    tooltip?: string
    loading?: boolean
    theme?: Theme
  }>(),
  {
    mean: 0,
    previousMean: null,
    minDaily: 0,
    peakDay: '-',
    peakDayValue: 0,
    label: DEFAULT_LABEL,
    tooltip: DEFAULT_TOOLTIP,
    loading: false,
    theme: undefined,
  },
)

const cardMetricRef = ref<InstanceType<typeof CardMetric> | null>(null)
const { isDark } = useThemeDetection(toRef(props, 'theme'))

const formattedMean = computed(() => {
  const value = props.mean
  const fractionDigits = Math.abs(value) < 1 ? 3 : 2
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
})

const hasPreviousData = computed(
  () => props.previousMean !== null && props.previousMean !== undefined,
)

const changePercent = computed(() => {
  if (!hasPreviousData.value) return 0
  const previousValue = props.previousMean!
  if (previousValue === 0) return props.mean > 0 ? 100 : 0
  return ((props.mean - previousValue) / previousValue) * 100
})

const changeLabel = computed(() => {
  const pct = changePercent.value.toFixed(1)
  if (changePercent.value > 0) return `+${pct}%`
  return `${pct}%`
})

const invertedBadgeClass = computed(() => {
  if (changePercent.value < 0) return 'change-badge--up'
  if (changePercent.value > 0) return 'change-badge--down'
  return 'change-badge--neutral'
})

defineExpose({ isDark, changePercent })
</script>

<style scoped>
.metric-value {
  font-family: var(--kiut-font-ui, 'Inter', ui-sans-serif, system-ui, sans-serif);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--kiut-text-primary);
}

.change-badge {
  font-family: var(--kiut-font-ui, 'Inter', ui-sans-serif, system-ui, sans-serif);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 999px;
  line-height: 1;
  letter-spacing: 0.01em;
}

.change-badge--up {
  background: #dcfce7;
  color: #166534;
}

.change-badge--down {
  background: #fee2e2;
  color: #b91c1c;
}

.change-badge--neutral {
  background: rgba(148, 163, 184, 0.16);
  color: #64748b;
}

.change-badge--dark.change-badge--up,
:global(.dark) .change-badge--up {
  background: rgba(74, 222, 128, 0.14);
  color: #4ade80;
}

.change-badge--dark.change-badge--down,
:global(.dark) .change-badge--down {
  background: rgba(251, 113, 133, 0.16);
  color: #fb7185;
}

.change-badge--dark.change-badge--neutral,
:global(.dark) .change-badge--neutral {
  background: rgba(148, 163, 184, 0.12);
  color: #94a3b8;
}
</style>
