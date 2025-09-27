// app/attributes/attributes.ts

import { Badge, Bed, Calendar, Check, Car, Mail, LucideIcon } from "lucide-react";

// --- Type Definition ---
export type VenueAttribute = {
  id: string;
  name: string;
  icon: LucideIcon; // Lucide React component
};

// --- Mock Data (Based on your HTML) ---
export const venueAttributes: VenueAttribute[] = [
  {
    id: "attr_1",
    name: "Free Parking",
    icon: Badge,
  },
  {
    id: "attr_2",
    name: "Big Terrace",
    icon: Bed,
  },
  {
    id: "attr_3",
    name: "Garden",
    icon: Calendar,
  },
  {
    id: "attr_4",
    name: "Pool",
    icon: Check,
  },
  {
    id: "attr_5",
    name: "Sound",
    icon: Car,
  },
  {
    id: "attr_6",
    name: "Live Concert",
    icon: Mail,
  },
];