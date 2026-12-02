import type { App } from "vue";

// ============================================
// Charts básicos
// ============================================
import ChartBar from "./stories/Charts/Bar/ChartBar.vue";
import ChartLine from "./stories/Charts/Line/ChartLine.vue";
import PieChart from "./stories/Charts/Pie/PieChart.vue";
import BoxplotChart from "./stories/Charts/Boxplot/BoxplotChart.vue";
import CandlestickChart from "./stories/Charts/Candlestick/CandlestickChart.vue";
import HistogramChart from "./stories/Charts/Histogram/HistogramChart.vue";
import SankeyChart from "./stories/Charts/Sankey/SankeyChart.vue";

// ============================================
// BusinessMetrics
// ============================================
import AgentsPerDay from "./stories/Charts/BusinessMetrics/AgentsPerDay/AgentsPerDay.vue";
import BookingManager from "./stories/Charts/BusinessMetrics/BookingManager/BookingManager.vue";
import Checkin from "./stories/Charts/BusinessMetrics/Checkin/Checkin.vue";
import CheckinMetrics from "./stories/Charts/BusinessMetrics/CheckinMetrics/CheckinMetrics.vue";
import CheckinErrorReasons from "./stories/Charts/BusinessMetrics/CheckinErrorReasons/CheckinErrorReasons.vue";
import CheckinContainer from "./stories/Charts/BusinessMetrics/CheckinContainer/CheckinContainer.vue";
export type {
  CheckinContainerExportSource,
  CheckinTrendView,
} from "./stories/Charts/BusinessMetrics/CheckinContainer/CheckinContainer.vue";
import CheckinSegments from "./stories/Charts/BusinessMetrics/CheckinSegments/checkinSegments.vue";
import Disruption from "./stories/Charts/BusinessMetrics/Disruption/Disruption.vue";
import FAQ from "./stories/Charts/BusinessMetrics/FAQ/FAQ.vue";
import MessagesPerAgent from "./stories/Charts/BusinessMetrics/MessagesPerAgent/MessagesPerAgent.vue";
import RecordLocator from "./stories/Charts/BusinessMetrics/RecordLocator/RecordLocator.vue";
import SalesByChannel from "./stories/Charts/BusinessMetrics/SalesByChannel/SalesByChannel.vue";
import Seller from "./stories/Charts/BusinessMetrics/Seller/Seller.vue";
import SellerContainer from "./stories/Charts/BusinessMetrics/SellerContainer/SellerContainer.vue";
export type {
  SellerContainerExportSource,
  SellerTrendView,
} from "./stories/Charts/BusinessMetrics/SellerContainer/SellerContainer.vue";
import Ancillaries from "./stories/Charts/BusinessMetrics/Ancillaries/Ancillaries.vue";
import AncillariesCR from "./stories/Charts/BusinessMetrics/AncillariesCR/AncillariesCR.vue";
import TopAgents from "./stories/Charts/BusinessMetrics/TopAgents/TopAgents.vue";
import PaymentMethod from "./stories/Charts/BusinessMetrics/PaymentMethod/PaymentMethod.vue";
import AgentHumanConversations from "./stories/Charts/BusinessMetrics/AgentHumanConv/AgentHumanConversations.vue";
import ChannelMetrics from "./stories/Charts/BusinessMetrics/ChannelMetrics/ChannelMetrics.vue";
import ConversationsHandledByAgent from "./stories/Charts/BusinessMetrics/ConversationsHandledByAgent/ConversationsHandledByAgent.vue";
import HumanFirstResponseTime from "./stories/Charts/BusinessMetrics/HumanFirstResponseTime/HumanFirstResponseTime.vue";
export type { FirstResponsePoint, FirstResponseSeries } from "./stories/Charts/BusinessMetrics/HumanFirstResponseTime/HumanFirstResponseTime.vue";
export type { ConversationsHandledByAgentItem } from "./stories/Charts/BusinessMetrics/ConversationsHandledByAgent/ConversationsHandledByAgent.vue";
import ConversationVolume from "./stories/Charts/BusinessMetrics/ConversationVolume/ConversationVolume.vue";
import TriageCombinations from "./stories/Charts/BusinessMetrics/TriageCombinations/TriageCombinations.vue";
import SelectLanguage from "./stories/Charts/BusinessMetrics/SelectLanguage/SelectLanguage.vue";
import Guardrails from "./stories/Charts/BusinessMetrics/Guardrails/Guardrails.vue";
import DisruptionNotifier from "./stories/Charts/BusinessMetrics/DisruptionNotifier/DisruptionNotifier.vue";
import TotalConversationsCard from "./stories/Charts/BusinessMetrics/TotalConversationsCard/TotalConversationsCard.vue";
import CsatP95Card from "./stories/Charts/BusinessMetrics/CsatP95Card/CsatP95Card.vue";
import CsatPulseCard from "./stories/Charts/BusinessMetrics/CsatPulseCard/CsatPulseCard.vue";
import CSATContainer from "./stories/Charts/BusinessMetrics/CSATContainer/CSATContainer.vue";
import AiGeneratedRevenueCard from "./stories/Charts/BusinessMetrics/AiGeneratedRevenueCard/AiGeneratedRevenueCard.vue";
import AiGeneratedChart from "./stories/Charts/BusinessMetrics/AiGeneratedRevenueCard/AiGeneratedChart.vue";
import TransactionsChart from "./stories/Charts/BusinessMetrics/Transactions/TransactionsChart.vue";
import CostCard from "./stories/Charts/BusinessMetrics/CostCard/CostCard.vue";
import HumanEscalations from "./stories/Charts/BusinessMetrics/HumanEscalations/HumanEscalations.vue";
import HumanEscalationsCard from "./stories/Charts/BusinessMetrics/HumanEscalationsCard/HumanEscalationsCard.vue";
import AvgResolutionTime from "./stories/Charts/BusinessMetrics/AvgResolutionTime/AvgResolutionTime.vue";
import AvgResolutionTimeCard from "./stories/Charts/BusinessMetrics/AvgResolutionTimeCard/AvgResolutionTimeCard.vue";
import CheckinCR from "./stories/Charts/BusinessMetrics/CheckinCR/CheckinCR.vue";
import CheckinKPI from "./stories/Charts/BusinessMetrics/CheckinKPI/CheckinKPI.vue";
export type {
  CheckinKpiLabels,
  CheckinKpiProps,
} from "./stories/Charts/BusinessMetrics/CheckinKPI/checkinKpiTypes";
export { DEFAULT_CHECKIN_KPI_LABELS } from "./stories/Charts/BusinessMetrics/CheckinKPI/checkinKpiTypes";
export {
  buildCheckinKpiFromRecord,
  mergeCheckinKpiWithPrevious,
} from "./stories/Charts/BusinessMetrics/CheckinKPI/buildCheckinKpiFromRecord";
export type {
  CheckinFailedKpiShape,
  CheckinKpiValues,
  CheckinRecordKpiShape,
} from "./stories/Charts/BusinessMetrics/CheckinKPI/buildCheckinKpiFromRecord";
import CheckinVolume from "./stories/Charts/BusinessMetrics/CheckinVolume/CheckinVolume.vue";
import CheckinInteractions from "./stories/Charts/BusinessMetrics/CheckinInteractions/CheckinInteractions.vue";
export type { CheckinInteractionsData } from "./stories/Charts/BusinessMetrics/CheckinInteractions/CheckinInteractions.vue";
import CheckinCompletionTime from "./stories/Charts/BusinessMetrics/CheckinCompletionTime/CheckinCompletionTime.vue";
export type { CheckinCompletionTimeData } from "./stories/Charts/BusinessMetrics/CheckinCompletionTime/CheckinCompletionTime.vue";
import SellerCR from "./stories/Charts/BusinessMetrics/SellerCR/SellerCR.vue";
import SellerKPI from "./stories/Charts/BusinessMetrics/SellerKPI/SellerKPI.vue";
import SellerInteractions from "./stories/Charts/BusinessMetrics/SellerInteractions/SellerInteractions.vue";
export type { SellerInteractionsData } from "./stories/Charts/BusinessMetrics/SellerInteractions/SellerInteractions.vue";
import SellerCompletionTime from "./stories/Charts/BusinessMetrics/SellerCompletionTime/SellerCompletionTime.vue";
export type { SellerCompletionTimeData } from "./stories/Charts/BusinessMetrics/SellerCompletionTime/SellerCompletionTime.vue";
export type {
  SellerKpiLabels,
  SellerKpiProps,
} from "./stories/Charts/BusinessMetrics/SellerKPI/sellerKpiTypes";
export { DEFAULT_SELLER_KPI_LABELS } from "./stories/Charts/BusinessMetrics/SellerKPI/sellerKpiTypes";
export {
  buildSellerKpiFromRecord,
  mergeSellerKpiWithPrevious,
} from "./stories/Charts/BusinessMetrics/SellerKPI/buildSellerKpiFromRecord";
export type {
  SellerFailedKpiShape,
  SellerKpiValues,
  SellerRecordKpiShape,
} from "./stories/Charts/BusinessMetrics/SellerKPI/buildSellerKpiFromRecord";
import BookingManagerCR from "./stories/Charts/BusinessMetrics/BookingManagerCR/BookingManagerCR.vue";

// NPS Metrics
import NpsDailyMetrics from "./stories/Charts/BusinessMetrics/Nps/npsDailyMetrics.vue";
import NpsMetrics from "./stories/Charts/BusinessMetrics/Nps/npsMetrics.vue";
import NpsOverviewMetrics from "./stories/Charts/BusinessMetrics/Nps/npsOverviewMetrics.vue";

// ============================================
// Cost & Tokens
// ============================================
import AWSCost from "./stories/Charts/AWSCost/AWSCost/AWSCost.vue";
import CostUsage from "./stories/Charts/CostTokens/CostUsage/CostUsage.vue";
import TokenUsage from "./stories/Charts/CostTokens/TokenUsage/TokenUsage.vue";
import ConversationCount from "./stories/Charts/CostTokens/ConversationCount/ConversationCount.vue";
import TopAgentsAnalysis from "./stories/Charts/CostTokens/TopAgentsAnalysis/TopAgentsAnalysis.vue";
import TopAgentsPie from "./stories/Charts/CostTokens/TopAgents/TopAgents.vue";
import DailyCostTrends from "./stories/Charts/CostTokens/DailyCostTrends/DailyCostTrends.vue";
import ModelUsage from "./stories/Charts/CostTokens/ModelUsage/ModelUsage.vue";
import MessageRoles from "./stories/Charts/CostTokens/MessageRoles/MessageRoles.vue";
import CostPerConversations from "./stories/Charts/CostTokens/CostPerConversations/CostPerConversations.vue";
import AwsCostCard from "./stories/Charts/CostTokens/AwsCostCard/AwsCostCard.vue";
import TotalCost from "./stories/Charts/CostTokens/TotalCost/TotalCost.vue";
import TotalTokens from "./stories/Charts/CostTokens/TotalTokens/TotalTokens.vue";
import MeanConversationCost from "./stories/Charts/CostTokens/MeanConversationCost/MeanConversationCost.vue";

// ============================================
// Componentes UI
// ============================================
import Tabs from "./components/Tabs/Tabs.vue";
export type { TabItem } from "./components/Tabs/Tabs.vue";
import Table from "./components/Table/Table.vue";
export type {
  FlatTableRow,
  TableCellSlotProps,
  TableColumn,
  TableColumnAlign,
  TableSortDirection,
} from "./components/Table/Table.vue";
import TableVersions from "./components/TableVersions/TableVersions.vue";
export type {
  EndpointStatus,
  HttpMethod,
  TableVersionsColumn,
  TableVersionsColumnAlign,
  TableVersionsColumnType,
  TableVersionsHistoryItem,
  TableVersionsLabels,
  TableVersionsRow,
  TableVersionsRowAction,
  VersionStatus,
} from "./components/TableVersions/tableVersionsTypes";
export {
  DEFAULT_TABLE_VERSIONS_LABELS,
  ENDPOINT_TABLE_VERSIONS_COLUMNS,
  RESOURCE_TABLE_VERSIONS_COLUMNS,
} from "./components/TableVersions/tableVersionsTypes";
import TableComparative from "./components/TableComparative/TableComparative.vue";
export type {
  TableComparativeCell,
  TableComparativeCellSlotProps,
  TableComparativeColumn,
  TableComparativeColumnHeaderSlotProps,
  TableComparativeGroup,
  TableComparativeLabels,
  TableComparativeRow,
  TableComparativeRowHeaderSlotProps,
  TableComparativeTone,
} from "./components/TableComparative/tableComparativeTypes";
export { DEFAULT_TABLE_COMPARATIVE_LABELS } from "./components/TableComparative/tableComparativeTypes";
import Filters from "./components/Filters/Filters.vue";
export type {
  FilterDefinition,
  FilterDefinitionDateRange,
  FilterDefinitionSelect,
  FilterDefinitionText,
  FilterOption,
  FiltersModelValue,
} from "./components/Filters/Filters.vue";

import InputText from "./components/Inputs/InputText.vue";
import InputPassword from "./components/Inputs/InputPassword.vue";
import InputTextarea from "./components/Inputs/InputTextarea.vue";
import InputFile from "./components/Inputs/InputFile.vue";
export type { FileUploadItem } from "./components/Inputs/InputFile.vue";
import ImageUploadCircle from "./components/Inputs/ImageUploadCircle.vue";
export type { ImageUploadCircleSize } from "./components/Inputs/ImageUploadCircle.vue";
import InputDateTime from "./components/Inputs/InputDateTime.vue";
export type { KiutDateTimeValue } from "./components/Inputs/InputDateTime.vue";
import InputTime from "./components/Inputs/InputTime.vue";
export type { KiutTimeValue } from "./components/Inputs/InputTime.vue";
import InputRange from "./components/Inputs/InputRange.vue";
export type { InputRangeOrientation } from "./components/Inputs/InputRange.vue";
import InputNumber from "./components/Inputs/InputNumber.vue";
import InputColorPicker from "./components/Inputs/InputColorPicker.vue";
import EmojiPicker from "./components/Inputs/EmojiPicker.vue";
export type {
  EmojiCategoryId,
  EmojiPickerCategory,
} from "./components/Inputs/emojiCatalog";
export {
  DEFAULT_EMOJI_CATALOG,
  DEFAULT_CATEGORY_LABELS,
  appendEmojiToDraft,
  buildDefaultCategories,
  extractEmojis,
  filterEmojiCatalog,
} from "./components/Inputs/emojiCatalog";
import Select from "./components/Inputs/Select.vue";
export type {
  KiutSelectOption,
  KiutSelectOptionBadge,
  KiutSelectOptionBadgeVariant,
  KiutSelectValue,
} from "./components/Inputs/Select.vue";
import LanguageSelect from "./components/Inputs/LanguageSelect.vue";
export type { KiutLanguageSelectOption } from "./components/Inputs/LanguageSelect.vue";
import LanguagePicker from "./components/Inputs/LanguagePicker.vue";
export type { KiutLanguagePickerOption } from "./components/Inputs/LanguagePicker.vue";
import MultiSelect from "./components/Inputs/MultiSelect.vue";
import Toggle from "./components/Inputs/Toggle.vue";
import Checkbox from "./components/Inputs/Checkbox.vue";
import InputPhone from "./components/Inputs/InputPhone.vue";
export type { KiutPhoneValue } from "./components/Inputs/InputPhone.vue";
import SelectablePills from "./components/Inputs/SelectablePills.vue";
export type { KiutPillItem } from "./components/Inputs/SelectablePills.vue";
import SegmentedControl from "./components/Inputs/SegmentedControl.vue";
export type { SegmentedItem } from "./components/Inputs/SegmentedControl.vue";
import DateRangePicker from "./components/Inputs/DateRangePicker.vue";
export type {
  KiutDateRange,
  KiutDatePresetId,
  KiutDateLocale,
} from "./components/Inputs/dateRangeUtils";
import DatePicker from "./components/Inputs/DatePicker.vue";
export type { KiutDateValue } from "./components/Inputs/DatePicker.vue";
import TimePicker from "./components/Inputs/TimePicker.vue";
import DatePickerPresets from "./components/Inputs/DatePickerPresets.vue";
import Tag from "./components/Tag/Tag.vue";
export type { KiutTagColor } from "./components/Tag/tagTypes";
import TranslationCountBadge from "./components/TranslationCountBadge/TranslationCountBadge.vue";
export type {
  KiutTranslationCountBadgeItem,
  KiutTranslationCountBadgeVariant,
} from "./components/TranslationCountBadge/translationCountBadgeTypes";
import TagSelect from "./components/Tag/TagSelect.vue";
export type {
  KiutTagSelectOption,
  KiutTagSelectValue,
} from "./components/Tag/tagTypes";
import Button from "./components/Button/Button.vue";
export type {
  KiutButtonVariant,
  KiutButtonActionTone,
  KiutButtonMenuOption,
  KiutButtonMenuAlign,
} from "./components/Button/Button.vue";
import Banner from "./components/BannerInfo/Banner.vue";
import Modal from "./components/Modal/Modal.vue";
import Section from "./components/Section/Section.vue";
import AppShellNavigation from "./components/AppShellNavigation/AppShellNavigation.vue";
export type {
  NavSection,
  NavItem,
} from "./components/AppShellNavigation/AppShellNavigation.vue";
import ModuleNavLayout from "./components/ModuleNav/ModuleNavLayout.vue";
export type { VerticalNavItem } from "./components/ModuleNav/moduleNavTypes";
import VerticalNavPanel from "./components/ModuleNav/VerticalNavPanel.vue";
import Notifications from "./components/Notifications/ConfigNotifications/Notifications.vue";
export type {
  NotificationItem,
  NotificationRole,
} from "./components/Notifications/ConfigNotifications/notificationTypes";
import NotificationCard from "./components/Notifications/NotificationCard/NotificationCard.vue";
import ButtonNotification from "./components/Notifications/ButtonNotifications/ButtonNotification.vue";
export type {
  InboxNotification,
  NotificationTone,
  NotificationType,
} from "./components/Notifications/NotificationCard/notificationCardTypes";
import Float from "./components/Float/Float.vue";
export type { FloatItem, FloatTone, FloatIcon } from "./components/Float/floatTypes";

// ============================================
// Estilos
// ============================================
import "./style.css";
import "./tailwind.css";

// ============================================
// Exports nombrados para importación directa
// ============================================
export {
  // Charts básicos
  ChartBar,
  ChartLine,
  PieChart,
  BoxplotChart,
  CandlestickChart,
  HistogramChart,
  SankeyChart,
  // BusinessMetrics
  AgentsPerDay,
  BookingManager,
  Checkin,
  CheckinContainer,
  CheckinMetrics,
  CheckinErrorReasons,
  CheckinSegments,
  Disruption,
  FAQ,
  MessagesPerAgent,
  RecordLocator,
  SalesByChannel,
  Seller,
  SellerContainer,
  Ancillaries,
  AncillariesCR,
  TopAgents,
  PaymentMethod,
  AgentHumanConversations,
  ChannelMetrics,
  ConversationsHandledByAgent,
  HumanFirstResponseTime,
  ConversationVolume,
  TriageCombinations,
  SelectLanguage,
  Guardrails,
  DisruptionNotifier,
  TotalConversationsCard,
  CsatP95Card,
  CsatPulseCard,
  CSATContainer,
  AiGeneratedRevenueCard,
  AiGeneratedChart,
  TransactionsChart,
  CostCard,
  HumanEscalations,
  HumanEscalationsCard,
  AvgResolutionTime,
  AvgResolutionTimeCard,
  CheckinCR,
  CheckinKPI,
  CheckinVolume,
  CheckinInteractions,
  CheckinCompletionTime,
  SellerCR,
  SellerKPI,
  SellerInteractions,
  SellerCompletionTime,
  BookingManagerCR,
  // NPS Metrics
  NpsDailyMetrics,
  NpsMetrics,
  NpsOverviewMetrics,
  // Cost & Tokens
  AWSCost,
  CostUsage,
  TokenUsage,
  ConversationCount,
  TopAgentsAnalysis,
  TopAgentsPie,
  DailyCostTrends,
  ModelUsage,
  MessageRoles,
  CostPerConversations,
  AwsCostCard,
  TotalCost,
  TotalTokens,
  MeanConversationCost,
  // UI
  Tabs,
  Table,
  TableVersions,
  TableComparative,
  Filters,
  InputText,
  InputPassword,
  InputTextarea,
  InputFile,
  ImageUploadCircle,
  InputDateTime,
  InputTime,
  InputRange,
  InputNumber,
  InputColorPicker,
  EmojiPicker,
  Select,
  LanguageSelect,
  LanguagePicker,
  MultiSelect,
  Toggle,
  Checkbox,
  InputPhone,
  SelectablePills,
  SegmentedControl,
  DateRangePicker,
  DatePicker,
  TimePicker,
  DatePickerPresets,
  Tag,
  TagSelect,
  TranslationCountBadge,
  Button,
  Banner,
  Modal,
  Section,
  AppShellNavigation,
  ModuleNavLayout,
  VerticalNavPanel,
  Notifications,
  NotificationCard,
  ButtonNotification,
  Float,
};

// ============================================
// Plugin de Vue (para app.use())
// ============================================
export const KiutUIPlugin = {
  install(app: App) {
    // Charts básicos
    app.component("KiutChartBar", ChartBar);
    app.component("KiutChartLine", ChartLine);
    app.component("KiutPieChart", PieChart);
    app.component("KiutBoxplotChart", BoxplotChart);
    app.component("KiutCandlestickChart", CandlestickChart);
    app.component("KiutHistogramChart", HistogramChart);
    app.component("KiutSankeyChart", SankeyChart);

    // BusinessMetrics
    app.component("KiutAgentsPerDay", AgentsPerDay);
    app.component("KiutBookingManager", BookingManager);
    app.component("KiutCheckin", Checkin);
    app.component("KiutCheckinContainer", CheckinContainer);
    app.component("KiutCheckinMetrics", CheckinMetrics);
    app.component("KiutCheckinErrorReasons", CheckinErrorReasons);
    app.component("KiutCheckinSegments", CheckinSegments);
    app.component("KiutDisruption", Disruption);
    app.component("KiutFAQ", FAQ);
    app.component("KiutMessagesPerAgent", MessagesPerAgent);
    app.component("KiutRecordLocator", RecordLocator);
    app.component("KiutSalesByChannel", SalesByChannel);
    app.component("KiutSeller", Seller);
    app.component("KiutSellerContainer", SellerContainer);
    app.component("KiutAncillaries", Ancillaries);
    app.component("KiutAncillariesCR", AncillariesCR);
    app.component("KiutTopAgents", TopAgents);
    app.component("KiutPaymentMethod", PaymentMethod);
    app.component("KiutAgentHumanConversations", AgentHumanConversations);
    app.component("KiutChannelMetrics", ChannelMetrics);
    app.component("KiutConversationsHandledByAgent", ConversationsHandledByAgent);
    app.component("KiutHumanFirstResponseTime", HumanFirstResponseTime);
    app.component("KiutConversationVolume", ConversationVolume);
    app.component("KiutTriageCombinations", TriageCombinations);
    app.component("KiutSelectLanguage", SelectLanguage);
    app.component("KiutGuardrails", Guardrails);
    app.component("KiutDisruptionNotifier", DisruptionNotifier);
    app.component("KiutTotalConversationsCard", TotalConversationsCard);
    app.component("KiutCsatP95Card", CsatP95Card);
    app.component("KiutCsatPulseCard", CsatPulseCard);
    app.component("KiutCSATContainer", CSATContainer);
    app.component("KiutAiGeneratedRevenueCard", AiGeneratedRevenueCard);
    app.component("KiutAiGeneratedChart", AiGeneratedChart);
    app.component("KiutTransactionsChart", TransactionsChart);
    app.component("KiutCostCard", CostCard);
    app.component("KiutHumanEscalations", HumanEscalations);
    app.component("KiutHumanEscalationsCard", HumanEscalationsCard);
    app.component("KiutAvgResolutionTime", AvgResolutionTime);
    app.component("KiutAvgResolutionTimeCard", AvgResolutionTimeCard);
    app.component("KiutCheckinCR", CheckinCR);
    app.component("KiutCheckinKPI", CheckinKPI);
    app.component("KiutCheckinVolume", CheckinVolume);
    app.component("KiutCheckinInteractions", CheckinInteractions);
    app.component("KiutCheckinCompletionTime", CheckinCompletionTime);
    app.component("KiutSellerCR", SellerCR);
    app.component("KiutSellerKPI", SellerKPI);
    app.component("KiutSellerInteractions", SellerInteractions);
    app.component("KiutSellerCompletionTime", SellerCompletionTime);
    app.component("KiutBookingManagerCR", BookingManagerCR);
    app.component("KiutNpsDailyMetrics", NpsDailyMetrics);
    app.component("KiutNpsMetrics", NpsMetrics);
    app.component("KiutNpsOverviewMetrics", NpsOverviewMetrics);

    // Cost & Tokens
    app.component("KiutAWSCost", AWSCost);
    app.component("KiutCostUsage", CostUsage);
    app.component("KiutTokenUsage", TokenUsage);
    app.component("KiutConversationCount", ConversationCount);
    app.component("KiutTopAgentsAnalysis", TopAgentsAnalysis);
    app.component("KiutTopAgentsPie", TopAgentsPie);
    app.component("KiutDailyCostTrends", DailyCostTrends);
    app.component("KiutModelUsage", ModelUsage);
    app.component("KiutMessageRoles", MessageRoles);
    app.component("KiutCostPerConversations", CostPerConversations);
    app.component("KiutAwsCostCard", AwsCostCard);
    app.component("KiutTotalCost", TotalCost);
    app.component("KiutTotalTokens", TotalTokens);
    app.component("KiutMeanConversationCost", MeanConversationCost);
    app.component("Tabs", Tabs);
    app.component("Table", Table);
    app.component("TableVersions", TableVersions);
    app.component("TableComparative", TableComparative);
    app.component("Filters", Filters);
    app.component("InputText", InputText);
    app.component("InputPassword", InputPassword);
    app.component("InputTextarea", InputTextarea);
    app.component("InputFile", InputFile);
    app.component("ImageUploadCircle", ImageUploadCircle);
    app.component("InputDateTime", InputDateTime);
    app.component("InputTime", InputTime);
    app.component("InputRange", InputRange);
    app.component("InputNumber", InputNumber);
    app.component("InputColorPicker", InputColorPicker);
    app.component("EmojiPicker", EmojiPicker);
    app.component("Select", Select);
    app.component("LanguageSelect", LanguageSelect);
    app.component("LanguagePicker", LanguagePicker);
    app.component("MultiSelect", MultiSelect);
    app.component("Toggle", Toggle);
    app.component("Checkbox", Checkbox);
    app.component("InputPhone", InputPhone);
    app.component("SelectablePills", SelectablePills);
    app.component("SegmentedControl", SegmentedControl);
    app.component("DateRangePicker", DateRangePicker);
    app.component("DatePicker", DatePicker);
    app.component("TimePicker", TimePicker);
    app.component("DatePickerPresets", DatePickerPresets);
    app.component("Tag", Tag);
    app.component("TagSelect", TagSelect);
    app.component("TranslationCountBadge", TranslationCountBadge);
    app.component("Button", Button);
    app.component("Banner", Banner);
    app.component("Modal", Modal);
    app.component("Section", Section);
    app.component("KiutAppShellNavigation", AppShellNavigation);
    app.component("ModuleNavLayout", ModuleNavLayout);
    app.component("VerticalNavPanel", VerticalNavPanel);
    app.component("Notifications", Notifications);
    app.component("Float", Float);
  },
};
