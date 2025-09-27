// app/locations/locations.ts

// --- Type Definition ---
export type Location = {
  id: string;
  image_url: string;
  map_link: string | null;
  name: string;
  inquiries: number;
  reservations: number;
  overall_score: number;
  status: "Active" | "Inactive" | "Pending";
  min_capacity: number;
  max_capacity: number;
  address: string;
  primary_phone: string;
  secondary_phone: string | null;
  attributes: ("bed" | "check" | "car" | "mail")[];
  event_types: string[];
};

// --- Mock Data (100 Records) ---
export const locations: Location[] = Array.from({ length: 100 }, (_, i) => {
  const id = (i + 1).toString();
  const statuses: Location["status"][] = ["Active", "Inactive", "Pending"];
  const attributesPool: Location["attributes"] = ["bed", "check", "car", "mail"];
  const eventTypesPool = ["Wedding", "Birthday", "Corporate", "Anniversary", "Conference", "Concert"];

  return {
    id,
    image_url: "/venue-dummy.png", 
    map_link: i % 2 === 0 ? `https://maps.google.com/?q=Venue+${id}` : null,
    name: `Venue ${id}`,
    inquiries: Math.floor(Math.random() * 20),
    reservations: Math.floor(Math.random() * 10),
    overall_score: Math.floor(Math.random() * 10) + 1, 
    status: statuses[Math.floor(Math.random() * statuses.length)],
    min_capacity: Math.floor(Math.random() * 50) + 20, 
    max_capacity: Math.floor(Math.random() * 500) + 100, 
    address: `${100 + i} Main Street, City ${i}, State ${(i % 50) + 1}, ZIP ${10000 + i}`,
    primary_phone: `+1-202-555-${String(1000 + i).slice(-4)}`,
    secondary_phone: i % 3 === 0 ? `+1-303-555-${String(2000 + i).slice(-4)}` : null,
    attributes: attributesPool.filter(() => Math.random() > 0.5), 
    event_types: eventTypesPool.filter(() => Math.random() > 0.6), 
  };
});