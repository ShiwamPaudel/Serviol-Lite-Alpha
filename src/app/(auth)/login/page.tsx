import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { auth } from "@/auth";
import { LoginForm } from "@/components/login-form";
import { ORG_NAME } from "@/lib/brand";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <main className="grid min-h-dvh bg-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <section className="flex flex-col px-6 py-8 sm:px-12">
        <Image src="/serviol-lite-logo.png" alt="Serviol Lite" width={862} height={168} priority className="h-8 w-auto self-start dark:hidden" />
        <Image src="/serviol-lite-logo-white.png" alt="Serviol Lite" width={862} height={168} priority className="hidden h-8 w-auto self-start dark:block" />
        <div className="flex flex-1 items-center">
          <div className="w-full max-w-sm py-12">
            <h1 className="text-[28px] font-medium leading-tight text-fg">Sign in</h1>
            <p className="mt-2 text-sm text-fg-3">Installations, tickets, PMS and follow-ups for {ORG_NAME}.</p>
            <div className="mt-8">
              <Suspense>
                <LoginForm />
              </Suspense>
            </div>
          </div>
        </div>
        <p className="text-xs text-fg-3">{ORG_NAME}</p>
      </section>

      <section className="relative hidden overflow-hidden bg-sidebar lg:flex lg:items-center lg:justify-center lg:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-signal/10" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full bg-signal/5" aria-hidden />
        <TicketPreview />
      </section>
    </main>
  );
}

/** A quiet rendering of a closed service ticket. */
function TicketPreview() {
  const rows: [string, string][] = [
    ["Institution", "Hotel Everest View"],
    ["Device", "Daikin FTKM50 Split AC"],
    ["Units", "6"],
    ["Service type", "Breakdown (On-site Addressed)"],
  ];

  return (
    <div className="relative w-full max-w-md rotate-[-1.5deg] rounded-2xl border border-line bg-surface p-7 shadow-[0_24px_48px_rgb(0_0_0/0.25)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-fg-3">Service ticket</p>
          <p className="mt-1 text-sm font-medium text-fg">No. 00128</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-2">
          <span className="size-1.5 rounded-full bg-signal" aria-hidden />
          Closed
        </span>
      </div>
      <dl className="mt-6 grid gap-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 text-sm">
            <dt className="text-fg-3">{label}</dt>
            <dd className="text-right text-fg">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5">
        <p className="text-xs text-fg-3">Work done</p>
        <p className="mt-1 text-sm leading-6 text-fg-2">Fixed a leak at the flare joint and recharged the refrigerant. Cleaned the filters and coil. Cooling is normal.</p>
      </div>
      <p className="mt-6 border-t border-line pt-4 text-xs text-fg-3">Closed by S. Karki, Service engineer</p>
    </div>
  );
}
