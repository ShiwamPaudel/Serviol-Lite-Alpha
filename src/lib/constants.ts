import type { ContractType, ServiceType, TicketStatus, UserRole } from "@/types/service";

export const serviceTypes: ServiceType[] = [
  "General Visit",
  "Pre - Installation",
  "Installation",
  "Application Issue",
  "Breakdown (On-site Addressed)",
  "Breakdown (On-call Addressed)",
  "PMS",
];

export const ticketStatuses: TicketStatus[] = ["Pending", "Closed"];

export const contractTypes: ContractType[] = [
  "Under Warranty",
  "Under AMC",
  "RRC",
  "Out of Warranty",
  "CMC",
  "Demo Unit",
];

export const roles: UserRole[] = ["Admin", "Viewer", "Engineer"];

export function isBreakdownServiceType(serviceType?: string) {
  return (serviceType ?? "").startsWith("Breakdown");
}
