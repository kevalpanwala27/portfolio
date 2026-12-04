// The seven case studies, in the order of the home page chapter.
import { aiChatLatency } from "./ai-chat-latency";
import { healthSyncSpeed } from "./health-sync-speed";
import { heartRateCrash } from "./heart-rate-crash";
import { notionSlowdown } from "./notion-slowdown";
import { scanCancelAcrossInstances } from "./scan-cancel-across-instances";
import { sydneyMissingDay } from "./sydney-missing-day";
import type { CaseStudy } from "./types";
import { waterWidgetOfflineTaps } from "./water-widget-offline-taps";

export type { CaseDemo, CaseNumber, CaseSection, CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  sydneyMissingDay,
  waterWidgetOfflineTaps,
  healthSyncSpeed,
  heartRateCrash,
  scanCancelAcrossInstances,
  notionSlowdown,
  aiChatLatency,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
