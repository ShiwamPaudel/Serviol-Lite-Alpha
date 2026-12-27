"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

/** Remarks box and close button. Shown only while the ticket is open; the closing note then appears in Details. */
export function TicketClosure({ ticketId, canAct, engineerRemarks }: { ticketId: string; canAct: boolean; engineerRemarks: string }) {
  const router = useRouter();
  const [savedRemarks, setSavedRemarks] = useState(engineerRemarks.trim());
  const [remarks, setRemarks] = useState(engineerRemarks.trim());
  const [busy, setBusy] = useState<"" | "remarks" | "close">("");

  useEffect(() => {
    setSavedRemarks(engineerRemarks.trim());
  }, [engineerRemarks]);

  async function patch(body: Record<string, string>, kind: "remarks" | "close") {
    setBusy(kind);
    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Could not save");
      }
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save");
      return false;
    } finally {
      setBusy("");
    }
  }

  async function saveRemarks() {
    const value = remarks.trim().slice(0, 1000);
    if (!value) return toast.error("Write the remarks first");
    if (await patch({ EngineerRemarks: value }, "remarks")) {
      setSavedRemarks(value);
      toast.success("Remarks saved");
      router.refresh();
    }
  }

  async function closeTicket() {
    const value = remarks.trim().slice(0, 1000);
    if (!value) return toast.error("Write what was done before closing");
    if (await patch({ TicketStatus: "Closed", EngineerRemarks: value }, "close")) {
      toast.success("Ticket closed");
      router.refresh();
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Remarks and closure</CardTitle>
      </CardHeader>
      {canAct ? (
        <CardContent className="flex flex-col gap-3">
          <Textarea
            value={remarks}
            onChange={(event) => setRemarks(event.target.value)}
            placeholder="Work done, pending reason or notes for the team"
            aria-label="Remarks"
            maxLength={1000}
          />
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <Button type="button" variant="ghost" onClick={saveRemarks} disabled={Boolean(busy) || remarks.trim() === savedRemarks}>
              {busy === "remarks" ? "Saving" : "Save remarks"}
            </Button>
            <Button type="button" onClick={closeTicket} disabled={Boolean(busy)}>
              <CheckCircle2 />
              {busy === "close" ? "Closing" : "Close ticket"}
            </Button>
          </div>
        </CardContent>
      ) : (
        <CardContent>
          <p className="text-sm text-fg-3">Waiting for the assigned engineer to close this ticket.</p>
        </CardContent>
      )}
    </Card>
  );
}
