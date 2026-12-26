// Weekly schedule. Set live: true to show the red LIVE badge.
export interface ServiceTime {
  name: string;
  time: string;
  live?: boolean;
}

export interface ScheduleDay {
  day: string;
  highlight?: boolean;
  services: ServiceTime[];
}

export const SUNDAY_SERVICES: ServiceTime[] = [
  { name: "Bible Study", time: "10:00–11:00 AM", live: true },
  { name: "Main Service", time: "11:00 AM–1:30 PM", live: true },
  { name: "English Service", time: "11:00 AM" },
];

export const WEEKLY_SCHEDULE: ScheduleDay[] = [
  {
    day: "Friday",
    services: [{ name: "uTalk / Youth", time: "7:00–9:00 PM" }],
  },
  {
    day: "Saturday",
    services: [
      { name: "Prayer Meeting", time: "10:30 AM–1:30 PM" },
      { name: "Homecell", time: "7:00–9:00 PM" },
    ],
  },
  { day: "Sunday", highlight: true, services: SUNDAY_SERVICES },
];
