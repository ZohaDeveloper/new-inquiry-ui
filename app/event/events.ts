// app/event/events.ts

// --- Type Definition ---
export type EventType = {
  id: string;
  name: string;
};

// --- Mock Data  ---
export const eventTypes: EventType[] = [
  {
    id: "evt_1",
    name: "Fairwell Party",
  },
  {
    id: "evt_2",
    name: "Wedding Ceremony",
  },
  {
    id: "evt_3",
    name: "Live Concert",
  },
  {
    id: "evt_4",
    name: "Birthday",
  },
];