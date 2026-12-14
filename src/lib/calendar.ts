const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;

export function sixMonthsFrom(date = new Date()): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 6, date.getUTCDate()));
  return d;
}

export function reminderText(score: number, url: string) {
  return {
    title: "Check my Purity Drop",
    details: `Six months ago my Rice Purity score was ${score}/100. Retake it and see what changed: ${url}`,
  };
}

/** Google Calendar "add event" template URL (all-day event). */
export function googleCalendarUrl(score: number, url: string, start = sixMonthsFrom()): string {
  const end = new Date(start.getTime() + 86400000);
  const { title, details } = reminderText(score, url);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    details,
    dates: `${ymd(start)}/${ymd(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** RFC 5545 .ics file contents for Apple Calendar and Outlook. */
export function icsFile(score: number, url: string, start = sixMonthsFrom()): string {
  const end = new Date(start.getTime() + 86400000);
  const { title, details } = reminderText(score, url);
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Real Rice Purity Test//Reminder//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${stamp}-${Math.random().toString(36).slice(2)}@realricepuritytest.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(start)}`,
    `DTEND;VALUE=DATE:${ymd(end)}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(details)}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "TRIGGER:PT9H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
