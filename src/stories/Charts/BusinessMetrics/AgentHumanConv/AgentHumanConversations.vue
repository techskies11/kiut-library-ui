<template>
  <ChartMetricContainer
    class="agent-human-conv-root h-full min-h-0"
    title="Agent Human Conversations"
    subtitle="Human conversation assignments and closures by agent"
    :loading="loading"
    lazy-mount
    @open="emit('open')"
  >
    <template #headerExport>
      <FooterExport
        v-if="enableExport && !loading"
        variant="inline"
        @export="handleExport"
        :loading="exportLoading"
      />
    </template>
    <div class="card-body">
      <div
        v-if="hasData"
        class="agent-human-conv grid grid-cols-5 gap-2 overflow-hidden"
        :class="{ 'agent-human-conv--dark': isDark }"
      >
        <CardMetric
          label="Conversations Opened"
          label-position="header"
          :value="formatNumber(totalEnqueued)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalEnqueued"
          :previous-value="previousTotalEnqueued"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
              />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Conversations Closed"
          label-position="header"
          :value="formatNumber(totalClosed)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalClosed"
          :previous-value="previousTotalClosed"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </template>
          <template #value>
            <div class="kpi-closed-value">
              <span class="kpi-closed-value__main">{{
                formatNumber(totalClosed)
              }}</span>
              <span v-if="closedPctLabel" class="kpi-closed-value__pct">{{
                closedPctLabel
              }}</span>
            </div>
          </template>
        </CardMetric>

        <CardMetric
          label="Transfers Received"
          label-position="header"
          :value="formatNumber(totalTransfersReceived)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalTransfersReceived"
          :previous-value="previousTotalTransferred"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m12 3c0 1.232-.046 2.453-.138 3.662a4.006 4.006 0 0 1-3.7 3.7 48.678 48.678 0 0 1-7.324 0 4.006 4.006 0 0 1-3.7-3.7c-.017-.22-.032-.441-.046-.662M4.5 12l3 3m-3-3 3-3"
              />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Transfers Made"
          label-position="header"
          :value="formatNumber(totalTransfersMade)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalTransfersMade"
          :previous-value="previousTotalTransfersMade"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
              />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Avg Time to Assign"
          label-position="header"
          :value="formatDurationDisplay(avgAssignSeconds)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="hhmmssToSeconds(avgAssignSeconds) ?? 0"
          :previous-value="previousAvgTimeToAssignSeconds"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </template>
          <template v-if="assignDurationTrend" #headerAside>
            <div :class="['duration-trend-badge', assignDurationTrend.class]">
              {{ assignDurationTrend.label }}
            </div>
          </template>
        </CardMetric>

        <CardMetric
          label="Avg First Response Time"
          label-position="header"
          :value="formatDurationDisplay(avgFirstResponseSeconds)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="hhmmssToSeconds(avgFirstResponseSeconds) ?? 0"
        >
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Avg Resolution Time"
          label-position="header"
          :value="formatDurationDisplay(avgResolutionSeconds)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="hhmmssToSeconds(avgResolutionSeconds) ?? 0"
          :previous-value="previousAvgConversationDurationSeconds"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </template>
          <template v-if="resolutionDurationTrend" #headerAside>
            <div
              :class="['duration-trend-badge', resolutionDurationTrend.class]"
            >
              {{ resolutionDurationTrend.label }}
            </div>
          </template>
        </CardMetric>

        <CardMetric
          label="Abandoned by customer"
          label-position="header"
          :value="formatNumber(totalAbandonedByCustomer)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalAbandonedByCustomer"
          :previous-value="previousTotalAbandoned"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
              />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Abandoned by agent"
          label-position="header"
          :value="formatNumber(totalAbandonedByAgent)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalAbandonedByAgent"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </template>
        </CardMetric>

        <CardMetric
          label="Ended without reply"
          label-position="header"
          :value="formatNumber(totalClosedWithoutReply)"
          :theme="theme"
          :icon-color="iconColor"
          :current-value="totalClosedWithoutReply"
        >
          <template #icon>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </template>
        </CardMetric>
      </div>

      <ChartMetricContainer
        v-if="hasAgentRows"
        class="agent-table-section mt-6"
        title="Conversations Managed by Agent"
        subtitle="Daily performance per human agent"
        :collapsible="false"
      >
        <template #headerAside>
          <div class="table-view-select flex justify-end">
            <Select
              v-model="tableViewMode"
              :options="tableViewModeOptions"
              aria-label-trigger="Table view mode"
              :show-option-check="false"
            />
          </div>
        </template>

        <div class="table-section w-full min-w-0">
          <Table
            :key="`${tableViewMode}-${sortKey}-${sortDirection}`"
            :columns="agentTableColumns"
            :rows="tableRows"
            :sort-key="sortKey"
            :sort-direction="sortDirection"
            :max-visible-rows="MAX_VISIBLE_ROWS"
            :info-tooltip-dark="isDark"
            row-key="id"
            @sort="onSortColumn"
          >
            <template #cell-date="{ row }">
              <span class="cell-plain">{{
                formatCompactDate(String(row.date))
              }}</span>
            </template>
            <template #cell-name="{ row }">
              <span class="cell-plain">{{
                formatAgentName(row.agent_name as string | null)
              }}</span>
            </template>
            <template #cell-email="{ row }">
              <span class="cell-plain cell-plain--muted">{{
                row.agent_email
              }}</span>
            </template>
            <template #cell-handled="{ row }">
              <span class="cell-plain">{{
                formatNumber(Number(row.handled))
              }}</span>
            </template>
            <template #cell-transfersReceived="{ row }">
              <span class="cell-plain cell-plain--orange">{{
                formatNumber(Number(row.transfersReceived))
              }}</span>
            </template>
            <template #cell-transfersMade="{ row }">
              <span class="cell-plain cell-plain--orange">{{
                formatNumber(Number(row.transfersMade))
              }}</span>
            </template>
            <template #cell-abandonedByCustomer="{ row }">
              <span class="cell-plain cell-plain--red">{{
                formatAbandonedDisplay(row.abandonedByCustomer as number)
              }}</span>
            </template>
            <template #cell-abandonedByAgent="{ row }">
              <span class="cell-plain cell-plain--red">{{
                formatAbandonedDisplay(row.abandonedByAgent as number)
              }}</span>
            </template>
            <template #cell-closedWithoutReply="{ row }">
              <span class="cell-plain cell-plain--red">{{
                formatAbandonedDisplay(row.closedWithoutReply as number)
              }}</span>
            </template>
            <template #cell-connected="{ row }">
              <span class="cell-plain cell-plain--muted">{{
                formatOptionalDisplay(row.connected_at as string | null)
              }}</span>
            </template>
            <template #cell-disconnected="{ row }">
              <span class="cell-plain cell-plain--muted">{{
                formatOptionalDisplay(row.disconnected_at as string | null)
              }}</span>
            </template>
            <template #cell-onlineTime="{ row }">
              <span class="cell-plain cell-plain--muted">{{
                formatOptionalDisplay(row.online_time_display as string | null)
              }}</span>
            </template>
            <template #cell-offlineTime="{ row }">
              <span class="cell-plain cell-plain--muted">{{
                formatOptionalDisplay(row.offline_time_display as string | null)
              }}</span>
            </template>
            <template #cell-avgAssignation="{ row }">
              <span class="cell-plain">{{ row.avg_assignation_display }}</span>
            </template>
            <template #cell-avgFirstResponse="{ row }">
              <span class="cell-plain">{{ row.avg_first_response_display }}</span>
            </template>
            <template #cell-avgResolution="{ row }">
              <span class="cell-plain">{{ row.avg_resolution_display }}</span>
            </template>
          </Table>
        </div>
      </ChartMetricContainer>

      <div v-else-if="!hasData" class="empty-state">
        <div class="empty-state-content">
          <div class="empty-icon-wrapper">
            <svg
              class="empty-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <p class="empty-title">No agent human conversation data available</p>
          <p class="empty-description">
            Try adjusting the date range or check your filters.
          </p>
        </div>
      </div>

      <div v-if="$slots.afterTable" class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <slot name="afterTable" />
      </div>
    </div>
  </ChartMetricContainer>
</template>

<script setup lang="ts">
import { computed, ref, toRef, watch } from "vue";
import { useNumberFormat } from "../../../../plugins/numberFormat";
import {
  useThemeDetection,
  type Theme,
} from "../../../../composables/useThemeDetection";
import ChartMetricContainer from "../../Utils/ChartMetricContainer/ChartMetricContainer.vue";
import CardMetric from "../../Utils/CardMetric/CardMetric.vue";
import { FooterExport, type ExportFormat } from "../../Utils/FooterExport";
import Table, {
  type TableColumn,
  type TableSortDirection,
} from "../../Utils/Table/Table.vue";
import Select, {
  type KiutSelectOption,
} from "../../../../components/Inputs/Select.vue";

interface AgentDayData {
  date: string;
  agent_email: string;
  agent_name?: string | null;
  agent_tag?: string | null;
  assigned_count: number;
  closed_count: number;
  transfers_received_count?: number;
  transfers_made_count?: number;
  /** @deprecated use transfers_received_count */
  transferred_count?: number;
  abandoned_count?: number;
  abandoned_by_customer_count?: number;
  abandoned_by_agent_count?: number;
  closed_without_agent_reply_count?: number;
  avg_time_to_assign_seconds?: DurationInput;
  avg_conversation_duration_seconds?: DurationInput;
  avg_first_response_seconds?: DurationInput;
  day_total_assigned?: number;
  day_total_closed?: number;
  day_total_enqueued?: number;
  day_total_transfers_received?: number;
  day_total_transfers_made?: number;
  /** @deprecated use day_total_transfers_received */
  day_total_transferred?: number;
  day_total_abandoned?: number;
  day_avg_time_to_assign_seconds?: DurationInput;
  day_avg_conversation_duration_seconds?: DurationInput;
  connected_at?: string | null;
  disconnected_at?: string | null;
  online_time_seconds?: DurationInput;
  offline_time_seconds?: DurationInput;
}

interface AgentHumanConvData {
  airline_name?: string;
  start_date?: string;
  end_date?: string;
  total_assigned?: number;
  total_closed?: number;
  total_enqueued?: number;
  total_transfers_received?: number;
  total_transfers_made?: number;
  /** @deprecated use total_transfers_received */
  total_transferred?: number;
  total_abandoned?: number;
  total_abandoned_by_customer?: number;
  total_abandoned_by_agent?: number;
  total_closed_without_agent_reply?: number;
  avg_time_to_assign_seconds?: DurationInput;
  avg_conversation_duration_seconds?: DurationInput;
  avg_first_response_seconds?: DurationInput;
  agents_by_day?: AgentDayData[];
}

interface AgentTableRow {
  id: string;
  date?: string;
  dateSort?: number;
  agent_name: string;
  agent_email: string;
  handled: number;
  transfersReceived: number;
  transfersMade: number;
  /** Customer left before an agent replied. */
  abandonedByCustomer: number;
  /** Assigned case whose first-response SLA breached. */
  abandonedByAgent: number;
  /** Assigned conversation that ended before the agent replied. */
  closedWithoutReply: number;
  connected_at: string | null;
  disconnected_at: string | null;
  online_time_display: string | null;
  offline_time_display: string | null;
  avg_assignation_seconds: number | null;
  avg_resolution_seconds: number | null;
  avg_assignation_display: string;
  avg_resolution_display: string;
  avg_first_response_display: string;
}

type DurationInput = string | number | null | undefined;
type TableViewMode = "by_date" | "aggregated";
type SortKey =
  | "date"
  | "name"
  | "email"
  | "handled"
  | "transfersReceived"
  | "transfersMade"
  | "abandonedByCustomer"
  | "abandonedByAgent"
  | "closedWithoutReply"
  | "avgAssignation"
  | "avgResolution";

const props = withDefaults(
  defineProps<{
    data?: AgentHumanConvData;
    loading?: boolean;
    theme?: Theme;
    enableExport?: boolean;
    exportLoading?: boolean;
    /** KPI icon color. Omitted keeps the default violet. */
    iconColor?: string;
    previousTotalEnqueued?: number | null;
    previousTotalClosed?: number | null;
    previousTotalTransferred?: number | null;
    previousTotalTransfersMade?: number | null;
    previousTotalAbandoned?: number | null;
    previousAvgTimeToAssignSeconds?: number | null;
    previousAvgConversationDurationSeconds?: number | null;
  }>(),
  {
    data: () => ({
      total_assigned: 0,
      total_closed: 0,
      total_enqueued: 0,
      total_transfers_received: 0,
      total_transfers_made: 0,
      total_transferred: 0,
      total_abandoned: 0,
      avg_time_to_assign_seconds: null as string | null,
      avg_conversation_duration_seconds: null as string | null,
      agents_by_day: [],
    }),
    loading: false,
    theme: undefined,
    enableExport: false,
    exportLoading: false,
    iconColor: undefined,
    previousTotalEnqueued: null,
    previousTotalClosed: null,
    previousTotalTransferred: null,
    previousTotalTransfersMade: null,
    previousTotalAbandoned: null,
    previousAvgTimeToAssignSeconds: null,
    previousAvgConversationDurationSeconds: null,
  },
);

const emit = defineEmits<{
  open: [];
  export: [format: ExportFormat];
}>();

const handleExport = (format: ExportFormat) => {
  emit("export", format);
};

const { isDark } = useThemeDetection(toRef(props, "theme"));

const PLACEHOLDER_EMAILS = new Set(["—", "-", "–", ""]);

function isValidAgentEmail(email: string | null | undefined): boolean {
  const normalized = email?.trim() ?? "";
  return normalized.length > 0 && !PLACEHOLDER_EMAILS.has(normalized);
}

/** Filas con agente identificable y actividad (asignación, cierre o transferencia). */
function isDisplayableAgentRow(agent: AgentDayData): boolean {
  if (!isValidAgentEmail(agent.agent_email)) return false;
  const assigned = agent.assigned_count ?? 0;
  const closed = agent.closed_count ?? 0;
  const transfersReceived = getTransfersReceivedCount(agent);
  const transfersMade = getTransfersMadeCount(agent);
  const abandonedByCustomer = getAbandonedByCustomerCount(agent);
  const abandonedByAgent = getAbandonedByAgentCount(agent);
  const closedWithoutReply = agent.closed_without_agent_reply_count ?? 0;
  return (
    assigned > 0 ||
    closed > 0 ||
    transfersReceived > 0 ||
    transfersMade > 0 ||
    abandonedByCustomer > 0 ||
    abandonedByAgent > 0 ||
    closedWithoutReply > 0
  );
}

function getHandledCount(agent: AgentDayData): number {
  return agent.closed_count ?? 0;
}

function getTransfersReceivedCount(agent: AgentDayData): number {
  return (
    agent.transfers_received_count ??
    agent.transferred_count ??
    0
  );
}

function getTransfersMadeCount(agent: AgentDayData): number {
  return agent.transfers_made_count ?? 0;
}

function hasAbandonmentSplit(agent: AgentDayData): boolean {
  return (
    agent.abandoned_by_customer_count != null ||
    agent.abandoned_by_agent_count != null
  );
}

function getAbandonedByCustomerCount(agent: AgentDayData): number {
  if (hasAbandonmentSplit(agent)) return agent.abandoned_by_customer_count ?? 0;
  return agent.abandoned_count ?? 0;
}

function getAbandonedByAgentCount(agent: AgentDayData): number {
  if (hasAbandonmentSplit(agent)) return agent.abandoned_by_agent_count ?? 0;
  return 0;
}

function formatAgentName(name: string | null | undefined): string {
  const normalized = name?.trim();
  return normalized ? normalized : "—";
}

function formatOptionalDisplay(value: string | null | undefined): string {
  const normalized = value?.trim();
  return normalized ? normalized : "—";
}

function formatAbandonedDisplay(value: number | null | undefined): string {
  if (value === null || value === undefined) return "0";
  return formatNumber(value);
}

const displayAgentRows = computed(() =>
  (props.data?.agents_by_day ?? []).filter(isDisplayableAgentRow),
);

const hasAgentRows = computed(() => displayAgentRows.value.length > 0);

const hasData = computed(() => {
  const hasEnqueued = (props.data?.total_enqueued ?? 0) > 0;
  const hasTransfersReceived =
    (props.data?.total_transfers_received ?? props.data?.total_transferred ?? 0) >
    0;
  const hasTransfersMade = (props.data?.total_transfers_made ?? 0) > 0;
  const hasAbandoned =
    (props.data?.total_abandoned ?? 0) > 0 ||
    (props.data?.total_abandoned_by_customer ?? 0) > 0 ||
    (props.data?.total_abandoned_by_agent ?? 0) > 0 ||
    (props.data?.total_closed_without_agent_reply ?? 0) > 0;
  return (
    hasAgentRows.value ||
    hasEnqueued ||
    hasTransfersReceived ||
    hasTransfersMade ||
    hasAbandoned
  );
});

const tableViewMode = ref<TableViewMode>("by_date");
const tableViewModeOptions: KiutSelectOption<TableViewMode>[] = [
  { value: "by_date", label: "By date" },
  { value: "aggregated", label: "Aggregated" },
];
const sortKey = ref<SortKey>("date");
const sortDirection = ref<TableSortDirection>("desc");

const MAX_VISIBLE_ROWS = 6;

const CONNECTIVITY_COLUMN_TOOLTIPS = {
  connected:
    "First time the agent entered AVAILABLE status on this UTC calendar day, shown in the airline support-center timezone.",
  disconnected:
    "Last OFFLINE or CLOSING_SHIFT event that day. Shows — if the agent was still AVAILABLE at the end of the UTC day.",
  online:
    "Total time in AVAILABLE status during the UTC day, summed across every connect/disconnect cycle. It is not Disconnected minus Connected.",
  offline:
    "Time in the UTC calendar day when the agent was not AVAILABLE (24 hours minus online time in range).",
} as const;

watch(tableViewMode, (mode) => {
  if (mode === "aggregated") {
    sortKey.value = "name";
    sortDirection.value = "asc";
  } else {
    sortKey.value = "date";
    sortDirection.value = "desc";
  }
});

function computeChangePercent(
  current: number,
  previous: number | null | undefined,
): number | null {
  if (previous === null || previous === undefined) return null;
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

function formatChangeLabel(percent: number): string {
  const pct = percent.toFixed(1);
  if (percent > 0) return `+${pct}%`;
  return `${pct}%`;
}

function trendBadgeClass(percent: number, lowerIsBetter = false): string {
  const effective = lowerIsBetter ? -percent : percent;
  if (effective > 0) return "change-badge--up";
  if (effective < 0) return "change-badge--down";
  return "change-badge--neutral";
}

function buildDurationTrend(
  current: number | null,
  previous: number | null | undefined,
): { label: string; class: string } | null {
  if (current === null) return null;
  const change = computeChangePercent(current, previous);
  if (change === null) return null;
  return {
    label: formatChangeLabel(change),
    class: trendBadgeClass(change, true),
  };
}

function hhmmssToSeconds(val: DurationInput): number | null {
  if (val === null || val === undefined || val === "") return null;
  if (typeof val === "number") {
    return Number.isFinite(val) ? val : null;
  }
  const trimmed = val.trim();
  if (!trimmed) return null;
  if (trimmed.includes(":")) {
    const parts = trimmed.split(":").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  const numeric = Number(trimmed);
  return Number.isFinite(numeric) ? numeric : null;
}

function secondsToHhmmss(seconds: number): string {
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatDurationDisplay(val: DurationInput): string {
  const seconds = hhmmssToSeconds(val);
  if (seconds === null) return "—";
  if (typeof val === "string" && val.includes(":")) return val.trim();
  return secondsToHhmmss(seconds);
}

const totalEnqueued = computed(() => props.data?.total_enqueued ?? 0);
const totalClosed = computed(() => props.data?.total_closed ?? 0);
const totalTransfersReceived = computed(
  () =>
    props.data?.total_transfers_received ?? props.data?.total_transferred ?? 0,
);
const totalTransfersMade = computed(() => props.data?.total_transfers_made ?? 0);
const totalAbandonedByCustomer = computed(() => {
  if (
    props.data?.total_abandoned_by_customer != null ||
    props.data?.total_abandoned_by_agent != null
  ) {
    return props.data?.total_abandoned_by_customer ?? 0;
  }
  return props.data?.total_abandoned ?? 0;
});
const totalAbandonedByAgent = computed(
  () => props.data?.total_abandoned_by_agent ?? 0,
);
const totalClosedWithoutReply = computed(
  () => props.data?.total_closed_without_agent_reply ?? 0,
);
const avgAssignSeconds = computed(
  () => props.data?.avg_time_to_assign_seconds ?? null,
);
const avgResolutionSeconds = computed(
  () => props.data?.avg_conversation_duration_seconds ?? null,
);
const avgFirstResponseSeconds = computed(
  () => props.data?.avg_first_response_seconds ?? null,
);

const closedPctLabel = computed(() => {
  if (totalEnqueued.value <= 0) return null;
  const pct = ((totalClosed.value / totalEnqueued.value) * 100).toFixed(1);
  return `(${pct}%)`;
});

const assignDurationTrend = computed(() =>
  buildDurationTrend(
    hhmmssToSeconds(avgAssignSeconds.value),
    props.previousAvgTimeToAssignSeconds,
  ),
);

const resolutionDurationTrend = computed(() =>
  buildDurationTrend(
    hhmmssToSeconds(avgResolutionSeconds.value),
    props.previousAvgConversationDurationSeconds,
  ),
);

function mapAgentToRow(agent: AgentDayData, index: number): AgentTableRow {
  return {
    id: `${agent.date}-${agent.agent_email}-${index}`,
    date: agent.date,
    dateSort: new Date(agent.date).getTime(),
    agent_name: agent.agent_name ?? "",
    agent_email: agent.agent_email,
    handled: getHandledCount(agent),
    transfersReceived: getTransfersReceivedCount(agent),
    transfersMade: getTransfersMadeCount(agent),
    abandonedByCustomer: getAbandonedByCustomerCount(agent),
    abandonedByAgent: getAbandonedByAgentCount(agent),
    closedWithoutReply: agent.closed_without_agent_reply_count ?? 0,
    connected_at: agent.connected_at ?? null,
    disconnected_at: agent.disconnected_at ?? null,
    online_time_display:
      agent.online_time_seconds == null || agent.online_time_seconds === ""
        ? null
        : formatDurationDisplay(agent.online_time_seconds),
    offline_time_display:
      agent.offline_time_seconds == null || agent.offline_time_seconds === ""
        ? null
        : formatDurationDisplay(agent.offline_time_seconds),
    avg_assignation_seconds: hhmmssToSeconds(agent.avg_time_to_assign_seconds),
    avg_resolution_seconds: hhmmssToSeconds(
      agent.avg_conversation_duration_seconds,
    ),
    avg_assignation_display: formatDurationDisplay(
      agent.avg_time_to_assign_seconds,
    ),
    avg_first_response_display: formatDurationDisplay(
      agent.avg_first_response_seconds,
    ),
    avg_resolution_display: formatDurationDisplay(
      agent.avg_conversation_duration_seconds,
    ),
  };
}

function aggregateAgents(agents: AgentDayData[]): AgentTableRow[] {
  const map = new Map<
    string,
    {
      agent_name: string;
      agent_email: string;
      handled: number;
      transfersReceived: number;
      transfersMade: number;
      abandonedByCustomer: number;
      abandonedByAgent: number;
      closedWithoutReply: number;
      assignSum: number;
      assignWeight: number;
      resolutionSum: number;
      resolutionWeight: number;
    }
  >();

  for (const agent of agents) {
    if (!isDisplayableAgentRow(agent)) continue;

    const key = agent.agent_email.trim();
    if (!map.has(key)) {
      map.set(key, {
        agent_name: agent.agent_name?.trim() ?? "",
        agent_email: key,
        handled: 0,
        transfersReceived: 0,
        transfersMade: 0,
        abandonedByCustomer: 0,
        abandonedByAgent: 0,
        closedWithoutReply: 0,
        assignSum: 0,
        assignWeight: 0,
        resolutionSum: 0,
        resolutionWeight: 0,
      });
    }

    const acc = map.get(key)!;
    const assigned = agent.assigned_count ?? 0;
    const closed = agent.closed_count ?? 0;
    acc.handled += getHandledCount(agent);
    acc.transfersReceived += getTransfersReceivedCount(agent);
    acc.transfersMade += getTransfersMadeCount(agent);
    acc.abandonedByCustomer += getAbandonedByCustomerCount(agent);
    acc.abandonedByAgent += getAbandonedByAgentCount(agent);
    acc.closedWithoutReply += agent.closed_without_agent_reply_count ?? 0;

    if (agent.agent_name?.trim()) {
      acc.agent_name = agent.agent_name.trim();
    }

    const assignSec = hhmmssToSeconds(agent.avg_time_to_assign_seconds);
    if (assignSec !== null && assigned > 0) {
      acc.assignSum += assignSec * assigned;
      acc.assignWeight += assigned;
    }

    const resSec = hhmmssToSeconds(agent.avg_conversation_duration_seconds);
    if (resSec !== null && closed > 0) {
      acc.resolutionSum += resSec * closed;
      acc.resolutionWeight += closed;
    }
  }

  return Array.from(map.values()).map((acc, index) => {
    const assignAvg =
      acc.assignWeight > 0 ? acc.assignSum / acc.assignWeight : null;
    const resAvg =
      acc.resolutionWeight > 0
        ? acc.resolutionSum / acc.resolutionWeight
        : null;
    return {
      id: `agg-${acc.agent_email}-${index}`,
      agent_name: acc.agent_name,
      agent_email: acc.agent_email,
      handled: acc.handled,
      transfersReceived: acc.transfersReceived,
      transfersMade: acc.transfersMade,
      abandonedByCustomer: acc.abandonedByCustomer,
      abandonedByAgent: acc.abandonedByAgent,
      closedWithoutReply: acc.closedWithoutReply,
      connected_at: null,
      disconnected_at: null,
      online_time_display: null,
      offline_time_display: null,
      avg_assignation_seconds: assignAvg,
      avg_resolution_seconds: resAvg,
      avg_assignation_display:
        assignAvg !== null ? secondsToHhmmss(assignAvg) : "—",
      avg_resolution_display: resAvg !== null ? secondsToHhmmss(resAvg) : "—",
      avg_first_response_display: "—",
    };
  });
}

const baseTableRows = computed<AgentTableRow[]>(() => {
  const agents = displayAgentRows.value;
  if (tableViewMode.value === "aggregated") {
    return aggregateAgents(agents);
  }
  return agents.map(mapAgentToRow);
});

function compareRows(
  a: AgentTableRow,
  b: AgentTableRow,
  key: SortKey,
  direction: TableSortDirection,
): number {
  const dir = direction === "asc" ? 1 : -1;
  let cmp = 0;

  switch (key) {
    case "date":
      cmp = (a.dateSort ?? 0) - (b.dateSort ?? 0);
      break;
    case "name":
      cmp = (a.agent_name || "").localeCompare(b.agent_name || "", undefined, {
        sensitivity: "base",
      });
      break;
    case "email":
      cmp = a.agent_email.localeCompare(b.agent_email, undefined, {
        sensitivity: "base",
      });
      break;
    case "handled":
      cmp = a.handled - b.handled;
      break;
    case "transfersReceived":
      cmp = a.transfersReceived - b.transfersReceived;
      break;
    case "transfersMade":
      cmp = a.transfersMade - b.transfersMade;
      break;
    case "abandonedByCustomer":
      cmp = (a.abandonedByCustomer ?? 0) - (b.abandonedByCustomer ?? 0);
      break;
    case "abandonedByAgent":
      cmp = (a.abandonedByAgent ?? 0) - (b.abandonedByAgent ?? 0);
      break;
    case "closedWithoutReply":
      cmp = (a.closedWithoutReply ?? 0) - (b.closedWithoutReply ?? 0);
      break;
    case "avgAssignation":
      cmp =
        (a.avg_assignation_seconds ?? Number.NEGATIVE_INFINITY) -
        (b.avg_assignation_seconds ?? Number.NEGATIVE_INFINITY);
      break;
    case "avgResolution":
      cmp =
        (a.avg_resolution_seconds ?? Number.NEGATIVE_INFINITY) -
        (b.avg_resolution_seconds ?? Number.NEGATIVE_INFINITY);
      break;
  }

  if (cmp !== 0) return cmp * dir;

  if (tableViewMode.value === "by_date" && key !== "date") {
    const dateCmp = (b.dateSort ?? 0) - (a.dateSort ?? 0);
    if (dateCmp !== 0) return dateCmp;
  }

  return (a.agent_name || "").localeCompare(b.agent_name || "", undefined, {
    sensitivity: "base",
  });
}

const sortedTableRows = computed(() => {
  const rows = [...baseTableRows.value];
  rows.sort((a, b) => compareRows(a, b, sortKey.value, sortDirection.value));
  return rows;
});

const tableRows = computed(
  (): Record<string, unknown>[] =>
    sortedTableRows.value as unknown as Record<string, unknown>[],
);

const agentTableColumns = computed<TableColumn[]>(() => {
  const cols: TableColumn[] = [];

  if (tableViewMode.value === "by_date") {
    cols.push({
      key: "date",
      label: "Date",
      align: "left",
      sortable: true,
    });
  }

  cols.push(
    { key: "name", label: "Name", align: "left", sortable: true },
    { key: "email", label: "Email", align: "left", sortable: true },
    { key: "handled", label: "Handled", align: "center", sortable: true },
    {
      key: "transfersReceived",
      label: "Transfers Received",
      align: "center",
      sortable: true,
    },
    {
      key: "transfersMade",
      label: "Transfers Made",
      align: "center",
      sortable: true,
    },
    {
      key: "abandonedByCustomer",
      label: "Abandoned by customer",
      align: "center",
      sortable: true,
      headerTooltip:
        "The customer left before an agent replied, and the first-response SLA did not breach.",
    },
    {
      key: "abandonedByAgent",
      label: "Abandoned by agent",
      align: "center",
      sortable: true,
      headerTooltip:
        "The case was assigned and the first-response SLA breached without agent action.",
    },
    {
      key: "closedWithoutReply",
      label: "Ended without reply",
      align: "center",
      sortable: true,
      headerTooltip:
        "Assigned to a human agent and ended before that agent sent a reply.",
    },
    {
      key: "connected",
      label: "Connected",
      align: "center",
      sortable: false,
      headerTooltip: CONNECTIVITY_COLUMN_TOOLTIPS.connected,
    },
    {
      key: "disconnected",
      label: "Disconnected",
      align: "center",
      sortable: false,
      headerTooltip: CONNECTIVITY_COLUMN_TOOLTIPS.disconnected,
    },
    {
      key: "onlineTime",
      label: "Online time in range",
      align: "center",
      sortable: false,
      headerTooltip: CONNECTIVITY_COLUMN_TOOLTIPS.online,
    },
    {
      key: "offlineTime",
      label: "Offline time in range",
      align: "center",
      sortable: false,
      headerTooltip: CONNECTIVITY_COLUMN_TOOLTIPS.offline,
    },
    {
      key: "avgAssignation",
      label: "Avg Assignation",
      align: "center",
      sortable: true,
    },
    {
      key: "avgFirstResponse",
      label: "Avg First Response",
      align: "center",
      sortable: false,
      headerTooltip: "Average time from this agent's assignment until their first reply.",
    },
    {
      key: "avgResolution",
      label: "Avg Resolution",
      align: "center",
      sortable: true,
    },
  );

  return cols;
});

function onSortColumn(key: string): void {
  const sortableKey = key as SortKey;

  if (sortKey.value === sortableKey) {
    sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
    return;
  }

  sortKey.value = sortableKey;
  if (sortableKey === "date") {
    sortDirection.value = "desc";
  } else if (sortableKey === "name" || sortableKey === "email") {
    sortDirection.value = "asc";
  } else {
    sortDirection.value = "desc";
  }
}

const formatNumber = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return "0";
  return useNumberFormat(value);
};

const formatDurationSeconds = (value: number | null | undefined): string => {
  if (value === undefined || value === null) {
    return "—";
  }
  if (value < 60) {
    return `${Math.round(value)}s`;
  }

  const totalSeconds = Math.round(value);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes < 60) {
    return `${minutes}m ${seconds}s`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
};

const formatCompactDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

defineExpose({ isDark });
</script>

<style scoped>
.card-body {
  animation: fadeIn 0.5s ease-out;
  flex: 0 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.table-view-select {
  width: 132px;
  min-width: 132px;
}

.table-view-select :deep(button) {
  min-height: 38px;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.875rem;
}

.agent-table-section {
  padding: 0;
  background: transparent;
  border: none;
}

.agent-table-section :deep(.chart-metric-container) {
  padding: 0;
  background: transparent;
}

.kpi-closed-value {
  display: flex;
  align-items: baseline;
  justify-content: flex-start;
  gap: 8px;
  flex-wrap: wrap;
  text-align: left;
}

.kpi-closed-value__main {
  font-family:
    "Inter", var(--kiut-font-ui, ui-sans-serif, system-ui, sans-serif);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--kiut-text-primary);
}

.kpi-closed-value__pct {
  font-family:
    "Inter", var(--kiut-font-ui, ui-sans-serif, system-ui, sans-serif);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  color: #9191a1;
}

.duration-trend-badge {
  font-family:
    var(--kiut-font-ui, ui-sans-serif, system-ui, sans-serif), "Inter",
    sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 999px;
  line-height: 1;
  letter-spacing: 0.01em;
}

.duration-trend-badge.change-badge--up {
  background: #dcfce7;
  color: #166534;
}

.duration-trend-badge.change-badge--down {
  background: #fee2e2;
  color: #b91c1c;
}

.duration-trend-badge.change-badge--neutral {
  background: rgba(148, 163, 184, 0.16);
  color: #64748b;
}

:global(.dark) .duration-trend-badge.change-badge--up,
:global(.dark-mode) .duration-trend-badge.change-badge--up,
.agent-human-conv--dark .duration-trend-badge.change-badge--up {
  background: #162d24;
  color: #4ade80;
}

:global(.dark) .duration-trend-badge.change-badge--down,
:global(.dark-mode) .duration-trend-badge.change-badge--down,
.agent-human-conv--dark .duration-trend-badge.change-badge--down {
  background: #3f1d20;
  color: #fb7185;
}

:global(.dark) .duration-trend-badge.change-badge--neutral,
:global(.dark-mode) .duration-trend-badge.change-badge--neutral,
.agent-human-conv--dark .duration-trend-badge.change-badge--neutral {
  background: rgba(148, 163, 184, 0.12);
  color: #94a3b8;
}

.table-section {
  display: flex;
  flex-direction: column;
}

.cell-plain {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--kiut-text-primary);
}

.cell-plain--muted {
  color: var(--kiut-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px;
  display: inline-block;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
  flex: 1;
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
  box-shadow: var(--kiut-shadow-empty-icon);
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
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .cell-plain--muted {
    max-width: 150px;
  }
}

.icon-orange {
  color: #f97316 !important;
}

.icon-red {
  color: #ef4444 !important;
}

.cell-plain--orange {
  color: #f97316;
  font-weight: 600;
}

.cell-plain--red {
  color: #ef4444;
  font-weight: 600;
}

/* Card "iniciados" usa el value default de CardMetric */
.agent-human-conv :deep(.metric-value) {
  font-size: 20px;
}

/* Padding del contenedor de cada card */
.agent-human-conv :deep(.chart-metric-container) {
  padding: 10px;
}
</style>
