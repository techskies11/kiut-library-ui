<template>
  <ChartMetricContainer
    class="h-full min-h-0"
    title="Top Agents Analysis"
    subtitle="Cost and token usage by agent"
    :collapsible="false"
    :loading="loading"
  >
    <div class="flex min-h-0 flex-1 flex-col font-[family-name:var(--kiut-font-ui,'Inter',ui-sans-serif,system-ui,sans-serif)]">

    <div class="card-body">
      <div v-if="hasData" class="charts-grid">
        <!-- Cost Chart -->
        <section class="chart-section">
          <h4 class="chart-section-title">Total cost per agent</h4>
          <div class="chart-container">
            <BarChart :data="costChartData" :options="costChartOptions" />
          </div>
        </section>

        <!-- Tokens Chart -->
        <section class="chart-section">
          <h4 class="chart-section-title">Total tokens per agent</h4>
          <div class="chart-container">
            <BarChart :data="tokensChartData" :options="tokensChartOptions" />
          </div>
        </section>
      </div>

      <!-- Empty State -->
      <section v-else class="empty-state">
        <div class="empty-state-content">
          <div class="empty-icon-wrapper">
            <ChartBarIcon class="empty-icon" />
          </div>
          <p class="empty-title">No top agents data</p>
          <p class="empty-description">Try adjusting the date range or check your filters to see agent analysis.</p>
        </div>
      </section>
    </div>
    </div>
  </ChartMetricContainer>
</template>

<script setup lang="ts">
import { kiutColor } from '../../../../utils/kiutColor'

import { computed, toRef } from 'vue'
import BarChart from '../../Bar/ChartBar.vue'
import ChartMetricContainer from '../../Utils/ChartMetricContainer/ChartMetricContainer.vue'
import { ChartBarIcon } from '@heroicons/vue/24/outline'
import { useCostCurrencyFormat } from '../../../../plugins/numberFormat'
import { useThemeDetection, type Theme } from '../../../../composables/useThemeDetection'
import { normalizeAgentDisplayName } from '../../../../utils/agentDisplayName'
import { chartFontFamily } from '../../chartInterFont'

// Modelo de datos para un agente
interface AgentData {
  agent_type: string;
  total_usage: number;
  total_tokens: number;
  total_cost: number;
  total_input_tokens: number;
  total_output_tokens: number;
  total_read_tokens: number;
  total_write_tokens: number;
  total_input_tokens_cost: number;
  total_output_tokens_cost: number;
  total_read_tokens_cost: number;
  total_write_tokens_cost: number;
  conversations: number;
  avg_tokens_per_conversation: number;
  avg_cost_per_conversation: number;
}

// Modelo de datos que recibe el componente
interface TopAgentsData {
  airline_name?: string;
  start_date?: string;
  end_date?: string;
  top_agents?: AgentData[];
}

const props = withDefaults(defineProps<{
  data?: TopAgentsData;
  loading?: boolean;
  options?: Record<string, any>;
  theme?: Theme;
}>(), {
  data: () => ({}),
  loading: false,
  options: undefined,
  theme: undefined,
});

// Theme detection with prop fallback
const { isDark, colors } = useThemeDetection(toRef(props, 'theme'))

// Check if we have data
const hasData = computed(() => {
  return props.data?.top_agents && props.data.top_agents.length > 0;
});

// Sorted agents by cost
const sortedAgentsByCost = computed(() => {
  if (!props.data?.top_agents) return [];
  return [...props.data.top_agents].sort((a, b) => (b.total_cost || 0) - (a.total_cost || 0));
});

// Sorted agents by tokens
const sortedAgentsByTokens = computed(() => {
  if (!props.data?.top_agents) return [];
  return [...props.data.top_agents].sort((a, b) => (b.total_tokens || 0) - (a.total_tokens || 0));
});

// Cost chart data
const costChartData = computed(() => {
  const agents = sortedAgentsByCost.value;
  
  if (agents.length === 0) {
    return { labels: [], datasets: [] };
  }

  return {
    labels: agents.map(agent => normalizeAgentDisplayName(agent.agent_type)),
    datasets: [
      {
        label: 'Total Cost',
        data: agents.map(agent => agent.total_cost || 0),
        backgroundColor: kiutColor('--kiut-primary-light', '#a78bfa') + '80',
        borderColor: kiutColor('--kiut-primary-light', '#a78bfa'),
        borderWidth: 1,
      }
    ]
  };
});

// Tokens chart data
const tokensChartData = computed(() => {
  const agents = sortedAgentsByTokens.value;
  
  if (agents.length === 0) {
    return { labels: [], datasets: [] };
  }

  return {
    labels: agents.map(agent => normalizeAgentDisplayName(agent.agent_type)),
    datasets: [
      {
        label: 'Total Tokens',
        data: agents.map(agent => agent.total_tokens || 0),
        backgroundColor: '#f59e0b80',
        borderColor: '#f59e0b',
        borderWidth: 1,
      }
    ]
  };
});

// Cost chart options
const costChartOptions = computed(() => {
  if (props.options) return props.options;
  
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: colors.value.tooltipBg,
        titleColor: colors.value.tooltipText,
        bodyColor: colors.value.tooltipText,
        borderColor: isDark.value ? 'rgba(198, 125, 255, 0.2)' : 'rgba(148, 163, 184, 0.2)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          family: chartFontFamily(),
          size: 13,
          weight: 600 as any,
        },
        bodyFont: {
          family: chartFontFamily(),
          size: 12,
          weight: 500 as any,
        },
        callbacks: {
          title: function(context: any) {
            return context[0]?.label || '';
          },
          label: function(context: any) {
            const agentType = context.label;
            const agent = props.data?.top_agents?.find(
              (item) => normalizeAgentDisplayName(item.agent_type) === agentType,
            );
            
            if (!agent) return 'No data';
            
            return [
              `Total Cost: ${useCostCurrencyFormat(agent.total_cost)}`,
              `Input Cost: ${useCostCurrencyFormat(agent.total_input_tokens_cost)}`,
              `Output Cost: ${useCostCurrencyFormat(agent.total_output_tokens_cost)}`,
              `Cache Read: ${useCostCurrencyFormat(agent.total_read_tokens_cost)}`,
              `Cache Write: ${useCostCurrencyFormat(agent.total_write_tokens_cost)}`,
            ];
          }
        }
      }
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: {
          font: { family: chartFontFamily(), size: 12, weight: 500 as any },
          color: colors.value.textSecondary,
          padding: 8,
        }
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: {
          color: colors.value.gridLines,
          lineWidth: 1,
          drawTicks: false,
        },
        ticks: {
          font: { family: chartFontFamily(), size: 12, weight: 500 as any },
          color: colors.value.textSecondary,
          padding: 8,
          callback: function(value: any) {
            return useCostCurrencyFormat(value);
          }
        }
      }
    }
  };
});

// Tokens chart options
const tokensChartOptions = computed(() => {
  if (props.options) return props.options;
  
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: colors.value.tooltipBg,
        titleColor: colors.value.tooltipText,
        bodyColor: colors.value.tooltipText,
        borderColor: isDark.value ? 'rgba(198, 125, 255, 0.2)' : 'rgba(148, 163, 184, 0.2)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          family: chartFontFamily(),
          size: 13,
          weight: 600 as any,
        },
        bodyFont: {
          family: chartFontFamily(),
          size: 12,
          weight: 500 as any,
        },
        callbacks: {
          title: function(context: any) {
            return context[0]?.label || '';
          },
          label: function(context: any) {
            const agentType = context.label;
            const agent = props.data?.top_agents?.find(
              (item) => normalizeAgentDisplayName(item.agent_type) === agentType,
            );
            
            if (!agent) return 'No data';
            
            return [
              `Total Tokens: ${agent.total_tokens.toLocaleString()}`,
              `Input Tokens: ${agent.total_input_tokens.toLocaleString()}`,
              `Output Tokens: ${agent.total_output_tokens.toLocaleString()}`,
              `Cache Read: ${agent.total_read_tokens.toLocaleString()}`,
              `Cache Write: ${agent.total_write_tokens.toLocaleString()}`,
            ];
          }
        }
      }
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: {
          font: { family: chartFontFamily(), size: 12, weight: 500 as any },
          color: colors.value.textSecondary,
          padding: 8,
        }
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: {
          color: colors.value.gridLines,
          lineWidth: 1,
          drawTicks: false,
        },
        ticks: {
          font: { family: chartFontFamily(), size: 12, weight: 500 as any },
          color: colors.value.textSecondary,
          padding: 8,
          callback: function(value: any) {
            return value.toLocaleString();
          }
        }
      }
    }
  };
});

defineExpose({ isDark })
</script>

<style scoped>
/* Card Body */
.card-body {
  min-height: 300px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Charts Grid */
.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  animation: fadeIn 0.5s ease-out;
  flex: 1;
  width: 100%;
  overflow: visible;
}

.chart-section {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: visible;
}

.chart-section-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--kiut-text-secondary);
  margin: 0 0 16px 0;
  letter-spacing: -0.01em;
}

.chart-container {
  height: 300px;
  flex: 1;
  min-height: 250px;
  width: 100%;
}

/* Empty State */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
}

.empty-state-content {
  text-align: center;
  max-width: 360px;
  animation: fadeIn 0.6s ease-out;
}

.empty-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: var(--kiut-bg-empty-icon);
  border-radius: 20px;
  margin: 0 auto 20px;
}

.empty-icon {
  width: 40px;
  height: 40px;
  color: var(--kiut-primary);
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--kiut-text-primary);
  margin: 0 0 8px 0;
  letter-spacing: -0.01em;
}

.empty-description {
  font-size: 14px;
  font-weight: 400;
  color: var(--kiut-text-secondary);
  line-height: 1.6;
  margin: 0;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive Design */
@media (max-width: 1280px) {
  .charts-grid {
    gap: 20px;
  }
  
  .chart-container {
    height: 280px;
    min-height: 240px;
  }
}

@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  
  .chart-container {
    height: 300px;
    min-height: 250px;
  }
}

@media (max-width: 768px) {
  .charts-grid {
    gap: 24px;
  }
  
  .chart-container {
    height: 280px;
    min-height: 220px;
  }
  
  .chart-section-title {
    font-size: 0.8125rem;
    margin-bottom: 12px;
  }
}

@media (max-width: 480px) {
  .charts-grid {
    gap: 20px;
  }
  
  .chart-container {
    height: 240px;
    min-height: 200px;
  }
  
  .chart-section-title {
    font-size: 0.75rem;
    margin-bottom: 10px;
  }
}
</style>

