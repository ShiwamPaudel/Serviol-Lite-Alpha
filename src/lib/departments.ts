/** Standard departments and areas where AC and kitchen equipment is installed. "Others" lets the user type any other name. */
export const OTHER_DEPARTMENT = "Others";

export const standardDepartments = [
  "Accounts",
  "Administration",
  "Banquet Hall",
  "Basement",
  "Bedroom",
  "Cafeteria",
  "Cold Storage",
  "Conference Room",
  "Corridor",
  "Dining Area",
  "Electrical Room",
  "Guest Room",
  "Gym",
  "Kitchen",
  "Living Room",
  "Lobby",
  "Manager's Office",
  "Meeting Room",
  "Open Office",
  "Pantry",
  "Production Area",
  "Reception",
  "Restaurant",
  "Rooftop / Plant Room",
  "Sales Floor",
  "Security Room",
  "Server Room",
  "Showroom",
  "Store Room",
  "Training Room",
  "Warehouse",
] as const;

export function isListedDepartment(value: string) {
  return (standardDepartments as readonly string[]).includes(value);
}
