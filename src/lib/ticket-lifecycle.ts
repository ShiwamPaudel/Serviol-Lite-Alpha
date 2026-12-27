import "server-only";

import { notifyAdminsTicketClosed } from "@/lib/push-notifications";
import { breakdownSmsText, sendEventSms } from "@/lib/sms";
import { dataService } from "@/lib/turso/service";
import { compactId } from "@/lib/utils";
import type { Ticket, UserRole } from "@/types/service";

async function ticketContext(ticket: Ticket) {
  const [customers, machines, engineers] = await Promise.all([
    dataService.customers(),
    dataService.machines(),
    dataService.engineers(),
  ]);
  const machineId = ticket.MachineID || ticket.InstallationID;
  return {
    customer: customers.find((item) => item.CustomerID === ticket.CustomerID),
    machine: machines.find((item) => item.MachineID === machineId || item.InstallationID === machineId),
    engineer: engineers.find((item) => item.EngineerID === ticket.AssignedEngineer),
  };
}

/** Runs once when a ticket moves to Closed: PMS completion, follow-up call, admin push. */
export async function afterTicketClosed(ticket: Ticket, actor: { name: string; role?: UserRole }) {
  const { customer, machine, engineer } = await ticketContext(ticket);
  const closedAt = new Date().toISOString();

  if (ticket.PMSID) {
    await dataService.updatePMSSchedule(ticket.PMSID, {
      Status: "Completed",
      CompletionDate: ticket.CompletionDate || closedAt.slice(0, 10),
      TicketID: ticket.TicketID,
      AssignedEngineer: ticket.AssignedEngineer,
    });
  }

  if (!(await dataService.followupForTicket(ticket.TicketID))) {
    await dataService.createFollowup({
      FollowupID: compactId("FUP"),
      TicketID: ticket.TicketID,
      CustomerID: ticket.CustomerID,
      CustomerName: customer?.NameOfCustomer || ticket.NameOfCustomer || "",
      ContactPerson: customer?.ContactPerson ?? "",
      Phone: customer?.Phone ?? "",
      Device: [machine?.Brand, machine?.Model || machine?.DeviceName].filter(Boolean).join(" ") || ticket.Model || "",
      ServiceType: ticket.ServiceType,
      EngineerName: engineer?.EngineerName ?? "",
      ClosedAt: closedAt,
      Status: "Pending",
      DoneBy: "",
      DoneAt: "",
      CreatedAt: closedAt,
    });
  }

  if (actor.role !== "Admin") {
    await notifyAdminsTicketClosed(ticket, actor.name).catch((error) => console.warn("Close push failed", error));
  }
}

/** A closed ticket set back to Pending puts its PMS row back on the schedule. */
export async function afterTicketReopened(ticket: Ticket) {
  if (!ticket.PMSID) return;
  await dataService.updatePMSSchedule(ticket.PMSID, {
    Status: "Scheduled",
    CompletionDate: "",
    TicketID: ticket.TicketID,
    AssignedEngineer: ticket.AssignedEngineer,
  });
}

export async function sendBreakdownSms(ticket: Ticket) {
  const { customer, machine } = await ticketContext(ticket);
  await sendEventSms("Breakdown", customer?.Phone, breakdownSmsText(machine));
}
