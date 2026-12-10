<template>
  <!-- ── DESKTOP: two-rail sidebar ── -->
  <aside
    v-if="!isMobile"
    class="kiut-app-shell-nav flex flex-col h-full overflow-hidden font-[family-name:var(--kiut-font-ui,'Inter',ui-sans-serif,system-ui,sans-serif)]"
    role="navigation"
    aria-label="Main navigation"
    v-bind="restAttrs"
  >
    <div class="flex flex-1 min-h-0">
      <!-- ── Primary rail ── -->
      <div
        class="primary-rail flex flex-col shrink-0 [background-color:var(--kiut-lateral-bg)] border-r justify-center"
        :style="{
          '--expanded-width': expandedPrimaryWidth,
          width: primaryRailWidth,
        }"
        @mouseenter="isHoveringRail = true"
        @mouseleave="isHoveringRail = false"
      >
        <div
          v-if="$slots.logo"
          class="flex justify-center items-center my-4 shrink-0"
        >
          <slot name="logo" :expanded="isHoveringRail" />
        </div>

        <nav
          class="flex-1 overflow-y-auto p-1 flex flex-col gap-1"
          aria-label="Sections"
        >
          <button
            v-for="section in sections"
            :key="section.id"
            type="button"
            :aria-current="
              selectedSectionId === section.id ? 'true' : undefined
            "
            :data-has-active="
              hasSectionActiveItem(section) ? 'true' : undefined
            "
            :title="section.label"
            class="ksn-section-btn group relative flex flex-row items-center justify-start gap-1 px-3 py-2.5 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kiut-primary)]/20"
            @click="selectSection(section)"
          >
            <component
              :is="section.icon"
              v-if="section.icon"
              class="shrink-0"
              :style="{ width: primaryIconSize, height: primaryIconSize }"
              aria-hidden="true"
            />
            <span
              class="leading-tight font-semibold tracking-wide text-left w-full truncate px-1 color-"
              :style="{ fontSize: primaryFontSize }"
            >
              {{ section.label }}
            </span>
          </button>
        </nav>

        <div
          v-if="$slots.footer"
          class="footer-section shrink-0 border-t [background-color:var(--kiut-lateral-bg)]"
        >
          <slot name="footer" :expanded="isHoveringRail" />
        </div>
      </div>

      <!-- ── Secondary panel ── -->
      <Transition name="ksn-sub">
        <div
          v-if="activeSection"
          key="secondary"
          class="secondary-panel flex flex-col shrink-0 [background-color:var(--kiut-lateral-bg)] border-r [border-color:var(--kiut-lateral-border-color)] overflow-hidden"
          :style="{ width: secondaryWidth }"
        >
          <div class="px-4 py-4 shrink-0">
            <p
              class="text-[12px] font-bold uppercase tracking-widest text-start [color:var(--kiut-text-subtitle)]"
            >
              {{ activeSection.label }}
            </p>
          </div>

          <nav
            class="flex-1 overflow-y-auto px-1 pb-3 flex flex-col gap-0.5"
            aria-label="Section items"
          >
            <button
              v-for="item in activeSection.items"
              :key="item.id"
              type="button"
              :data-nav-id="item.id"
              :aria-current="isItemActive(item) ? 'page' : undefined"
              class="ksn-item-btn group flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kiut-primary)]/20"
              @click="navigateToItem(activeSection!, item)"
            >
              <component
                :is="item.icon"
                v-if="item.icon"
                :style="{ width: secondaryIconSize, height: secondaryIconSize }"
              />
              <span class="truncate" :style="{ fontSize: secondaryFontSize }">{{
                item.label
              }}</span>
            </button>
          </nav>
        </div>
      </Transition>
    </div>
  </aside>

  <!-- ── MOBILE: fixed bottom tab bar + bottom sheet ── -->
  <div
    v-else
    class="kiut-app-shell-nav font-[family-name:var(--kiut-font-ui,'Inter',ui-sans-serif,system-ui,sans-serif)]"
    role="navigation"
    aria-label="Main navigation"
    v-bind="restAttrs"
  >
    <!-- Backdrop overlay -->
    <Transition name="ksn-overlay">
      <div
        v-if="activeSection"
        class="fixed inset-0 bg-black/40 z-40"
        aria-hidden="true"
        @click="closeSheet"
      />
    </Transition>

    <!-- Bottom sheet -->
    <Transition name="ksn-sheet">
      <div
        v-if="activeSection"
        class="mobile-subsections fixed left-0 right-0 bottom-0 z-50 [background-color:var(--kiut-lateral-bg)] rounded-t-2xl shadow-2xl border-t max-h-[70vh] flex flex-col"
        :style="{ paddingBottom: props.mobileBarHeight }"
      >
        <!-- Drag handle -->
        <div class="flex justify-center pt-3 pb-1 shrink-0">
          <div
            class="w-10 h-1 rounded-full [background-color:var(--kiut-lateral-border-color)] dark:bg-[color:var(--kiut-primary)]/30"
          />
        </div>

        <!-- Sheet header -->
        <div class="flex items-center justify-between px-5 py-3 shrink-0">
          <p
            class="text-xs font-bold uppercase tracking-widest [color:var(--kiut-text-muted)]"
          >
            {{ activeSection.label }}
          </p>
          <button
            type="button"
            class="w-8 h-8 flex items-center justify-center rounded-lg [color:var(--kiut-text-muted)] hover:bg-[color:var(--kiut-primary)]/10 hover:text-[color:var(--kiut-primary)] dark:hover:bg-[color:var(--kiut-primary)]/20 dark:hover:text-[color:var(--kiut-primary-light)] transition-colors"
            aria-label="Close"
            @click="closeSheet"
          >
            <svg
              class="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Items list -->
        <nav
          class="overflow-y-auto flex-1 px-3 pb-5 flex flex-col gap-1"
          aria-label="Section items"
        >
          <button
            v-for="item in activeSection.items"
            :key="item.id"
            type="button"
            :data-nav-id="item.id"
            :aria-current="isItemActive(item) ? 'page' : undefined"
            class="ksn-item-btn group flex items-center gap-3 w-full text-left px-4 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kiut-primary)]/20 min-h-[52px]"
            @click="mobileNavigateToItem(activeSection!, item)"
          >
            <component
              :is="item.icon"
              v-if="item.icon"
              class="shrink-0"
              :style="{ width: '18px', height: '18px' }"
              aria-hidden="true"
            />
            <span class="truncate text-[15px]">{{ item.label }}</span>
          </button>
        </nav>
      </div>
    </Transition>

    <!-- Bottom tab bar -->
    <nav
      class="ksn-mobile-bar fixed bottom-0 left-0 right-0 z-50 border-t flex items-stretch justify-around overflow-hidden"
      :style="{ height: mobileBarHeight }"
      aria-label="Sections"
    >
      <button
        v-for="section in sections"
        :key="section.id"
        type="button"
        :aria-current="selectedSectionId === section.id ? 'true' : undefined"
        :data-has-active="hasSectionActiveItem(section) ? 'true' : undefined"
        class="ksn-section-btn relative flex-1 flex flex-col items-center justify-center gap-1 py-1 px-0.5 min-w-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:ring-2 focus-visible:ring-inset"
        @click="selectSection(section)"
      >
        <!-- Active indicator line at top -->
        <span
          v-if="
            selectedSectionId === section.id || hasSectionActiveItem(section)
          "
          class="absolute top-0 w-1/2 h-0.5 rounded-full [background-color:var(--kiut-primary)]"
          aria-hidden="true"
        />
        <component
          :is="section.icon"
          v-if="section.icon"
          class="shrink-0"
          :style="{ width: primaryIconSize, height: primaryIconSize }"
          aria-hidden="true"
        />
        <span
          class="text-[9px] font-semibold leading-none truncate w-full text-center px-0.5"
        >
          {{ section.label }}
        </span>
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
  onMounted,
  onUnmounted,
  useAttrs,
  type Component,
} from "vue";

import { resolveActiveNavPath } from "./activeNavPath";

defineOptions({ name: "AppShellNavigation", inheritAttrs: false });

const isHoveringRail = ref(false);

export interface NavItem {
  id: string;
  label: string;
  icon?: Component;
  path: string;
}

export interface NavSection {
  id: string;
  label: string;
  icon?: Component;
  items?: NavItem[];
  path?: string;
}

const props = withDefaults(
  defineProps<{
    /** List of the sections and the items. */
    sections: NavSection[];

    /** What Section is open and with 'update:selectedSectionId' we say to the father will be the next */
    selectedSectionId?: string | null;

    /** Actual route */
    activePath?: string;

    /** Width of the Section Panel Expanded */
    expandedPrimaryWidth?: string;

    /** Width of the Items Panel */
    secondaryWidth?: string;

    /** Font Size of the Section Panel */
    primaryFontSize?: string;

    /** Font Size of the Items Panel */
    secondaryFontSize?: string;

    /** Icon size for the primary rail buttons */
    primaryIconSize?: string;

    /** Icon size for the secondary panel items */
    secondaryIconSize?: string;

    /** Base width of the primary rail (collapsed, no hover) */
    primaryRailWidth?: string;

    /**
     * Viewport width (px) below which the mobile layout is used.
     * @default 768
     */
    mobileBreakpoint?: number;

    /**
     * Height of the bottom tab bar on mobile. Consumers should add
     * padding-bottom of the same value to their main content area.
     * @default '4rem'
     */
    mobileBarHeight?: string;
  }>(),
  {
    selectedSectionId: null,
    activePath: "",
    expandedPrimaryWidth: "8rem",
    secondaryWidth: "12.5rem",
    primaryFontSize: "11px",
    secondaryFontSize: "14px",
    primaryIconSize: "24px",
    secondaryIconSize: "14px",
    primaryRailWidth: "3.4rem",
    mobileBreakpoint: 768,
    mobileBarHeight: "4rem",
  },
);

const emit = defineEmits<{
  /** Fired when the user clicks a section button. Toggle: clicking the active section closes it. */
  "update:selectedSectionId": [value: string | null];

  /** Fired when the user clicks a navigation item. Use this to call `router.push(item.path)`. */
  navigate: [payload: { section: NavSection; item: NavItem }];
}>();

const attrs = useAttrs();
const { class: _class, ...restAttrs } = attrs as Record<string, unknown>;

// ── Mobile detection ──────────────────────────────────────────────

const isMobile = ref(false);

function checkMobile() {
  if (typeof window === "undefined") return;
  isMobile.value = window.innerWidth < props.mobileBreakpoint;
}

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
});

// ── Shared logic ──────────────────────────────────────────────────

const activeSection = computed<NavSection | null>(() => {
  const section = props.sections.find((s) => s.id === props.selectedSectionId);
  return section?.items?.length ? section : null;
});

const activeItemPath = computed(() =>
  resolveActiveNavPath(
    props.activePath,
    props.sections.flatMap((section) =>
      (section.items ?? []).map((item) => item.path),
    ),
  ),
);

function isItemActive(item: NavItem): boolean {
  return item.path === activeItemPath.value;
}

function hasSectionActiveItem(section: NavSection): boolean {
  if (!section.items?.length) {
    if (!props.activePath || !section.path) return false;
    return (
      props.activePath === section.path ||
      props.activePath.startsWith(section.path + "/")
    );
  }
  return section.items.some(isItemActive);
}

function selectSection(section: NavSection): void {
  if (!section.items?.length) {
    emit("update:selectedSectionId", null);
    emit("navigate", {
      section,
      item: { id: section.id, label: section.label, path: section.path! },
    });
    return;
  }
  const nextId = props.selectedSectionId === section.id ? null : section.id;
  emit("update:selectedSectionId", nextId);
}

function navigateToItem(section: NavSection, item: NavItem): void {
  emit("navigate", { section, item });
}

function closeSheet(): void {
  emit("update:selectedSectionId", null);
}

function mobileNavigateToItem(section: NavSection, item: NavItem): void {
  navigateToItem(section, item);
  closeSheet();
}
</script>

<style scoped>
/* Normal */
.primary-rail .ksn-section-btn {
  color: var(--kiut-text-secondary, #64748b);
}

/* Hover */
.primary-rail .ksn-section-btn:not([aria-current="true"]):hover {
  background-color: var(--kiut-primary-section);
  color: var(--kiut-text);
}

.dark .primary-rail .ksn-section-btn:not([aria-current="true"]):hover {
  background-color: var(--kiut-primary-section);
  color: #f5f3ff;
}

/* Activa vista */
.primary-rail .ksn-section-btn[data-has-active="true"] {
  color: var(--kiut-text);
}

.dark .primary-rail .ksn-section-btn[data-has-active="true"] {
  color: var(--kiut-text);
}

/* Buscando otra */
.primary-rail .ksn-section-btn[aria-current="true"] {
  background-color: var(--kiut-primary-section);
  color: var(--kiut-text);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.dark .primary-rail .ksn-section-btn[aria-current="true"] {
  background-color: var(--kiut-primary-section);
  color: var(--kiut-text);
}

/* Second Rail */
/* Normal */
.ksn-item-btn {
  color: var(--kiut-text-primary, #1e293b);
}

.dark .ksn-item-btn {
  color: var(--kiut-text-primary, #f8f9fa);
}

/* Hover */
.ksn-item-btn:not([aria-current="page"]):hover {
  background-color: var(--kiut-primary-section);
  color: var(--kiut-text);
}

.dark .ksn-item-btn:not([aria-current="page"]):hover {
  background-color: var(--kiut-primary-section);
  color: #f5f3ff;
}

/* Active */
.ksn-item-btn[aria-current="page"] {
  background-color: var(--kiut-secondary-section, #895af6);
  color: var(--kiut-text);
}

.dark .ksn-item-btn[aria-current="page"] {
  color: var(--kiut-text); /* purple-300 */
}

/* Rail Mobile */

.mobile-subsections {
  border-color: var(--kiut-lateral-border-color);
}

.ksn-mobile-bar {
  background-color: var(--kiut-lateral-bg);
  border-color: var(--kiut-lateral-border-color);
}

.ksn-mobile-bar .ksn-section-btn {
  color: var(--kiut-text-muted, #94a3b8);
}

.ksn-mobile-bar .ksn-section-btn[data-has-active="true"] {
  color: var(--kiut-primary, #8b5cf6);
  opacity: 0.75;
}

.ksn-mobile-bar .ksn-section-btn[aria-current="true"] {
  color: var(--kiut-primary, #8b5cf6);
  opacity: 1;
}

.ksn-mobile-bar .ksn-section-btn[data-has-active="true"]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px
    color-mix(in srgb, var(--kiut-primary, #8b5cf6) 30%, transparent);
}

/* ── Desktop: primary rail hover expand ── */
.primary-rail:hover {
  width: var(--expanded-width) !important;
}

.primary-rail {
  border-color: var(--kiut-lateral-border-color);
  transition: width 0.1s ease;
}

.primary-rail:not(:hover) {
  transition: width 0.1s ease 0.2s;
}

.primary-rail span {
  transition:
    opacity 0.2s ease,
    visibility 0.2s ease;
  opacity: 1;
  visibility: visible;
}

.primary-rail:not(:hover) span {
  opacity: 0;
  visibility: hidden;
}

.primary-rail .footer-section {
  border-color: var(--kiut-lateral-border-color);
}

/* ── Desktop: secondary panel slide-in ── */
.ksn-sub-enter-active,
.ksn-sub-leave-active {
  transition:
    transform 0.22s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}
.ksn-sub-enter-from,
.ksn-sub-leave-to {
  transform: translateX(-12px);
  opacity: 0;
}

/* ── Mobile: backdrop fade ── */
.ksn-overlay-enter-active,
.ksn-overlay-leave-active {
  transition: opacity 0.22s ease;
}
.ksn-overlay-enter-from,
.ksn-overlay-leave-to {
  opacity: 0;
}

/* ── Mobile: bottom sheet slide-up ── */
.ksn-sheet-enter-active,
.ksn-sheet-leave-active {
  transition:
    transform 0.28s cubic-bezier(0.32, 0.72, 0, 1),
    opacity 0.2s ease;
}
.ksn-sheet-enter-from,
.ksn-sheet-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
