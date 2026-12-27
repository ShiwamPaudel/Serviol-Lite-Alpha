import "server-only";

import { cache } from "react";
import { ORG_NAME } from "@/lib/brand";
import { getCalendarMode, setCalendarMode, type CalendarMode } from "@/lib/calendar-mode";
import { dataService } from "@/lib/turso/service";

export const settingKeys = {
  smsEnabled: "sms.enabled",
  smsBreakdown: "sms.breakdown",
  smsPms: "sms.pms",
  calendarNepali: "calendar.nepali",
} as const;

export type SettingKey = (typeof settingKeys)[keyof typeof settingKeys];

// SMS stays off until an admin turns it on; the per-event switches default to on.
const defaults: Record<SettingKey, boolean> = {
  "sms.enabled": false,
  "sms.breakdown": true,
  "sms.pms": true,
  "calendar.nepali": false,
};

export async function smsSettings() {
  const stored = await dataService.settings();
  const read = (key: SettingKey) => (stored.has(key) ? stored.get(key) === "true" : defaults[key]);
  return {
    enabled: read(settingKeys.smsEnabled),
    breakdown: read(settingKeys.smsBreakdown),
    pms: read(settingKeys.smsPms),
  };
}

/** Organisation details. The name is shown in the app shell. Edited in Settings > Organization. */
export const orgKeys = {
  name: "org.name",
  address: "org.address",
  phone: "org.phone",
  servicePhone: "org.servicePhone",
  email: "org.email",
  website: "org.website",
} as const;

export type OrgDetails = Record<keyof typeof orgKeys, string>;

export async function orgDetails(): Promise<OrgDetails> {
  const stored = await dataService.settings();
  const read = (key: string) => (stored.get(key) ?? "").trim();
  return {
    name: read(orgKeys.name) || ORG_NAME,
    address: read(orgKeys.address),
    phone: read(orgKeys.phone),
    servicePhone: read(orgKeys.servicePhone),
    email: read(orgKeys.email),
    website: read(orgKeys.website),
  };
}

/**
 * Reads the calendar setting once per request and applies it, so formatDate() and friends show BS or AD.
 * Called from auth() and the cron routes. A failed read keeps the last known mode.
 */
export const loadCalendarMode = cache(async (): Promise<CalendarMode> => {
  try {
    const stored = await dataService.settings();
    const mode: CalendarMode = stored.get(settingKeys.calendarNepali) === "true" ? "BS" : "AD";
    setCalendarMode(mode);
    return mode;
  } catch {
    return getCalendarMode();
  }
});

export function isSettingKey(value: string): value is SettingKey {
  return Object.values(settingKeys).includes(value as SettingKey);
}
