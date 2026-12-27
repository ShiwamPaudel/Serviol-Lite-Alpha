import { OrganizationForm } from "@/components/settings-controls";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { orgDetails } from "@/lib/settings";
import { settingsAccess } from "../access";

export const dynamic = "force-dynamic";
export const metadata = { title: "Organization · Settings" };

export default async function OrganizationSettingsPage() {
  const { canEdit } = await settingsAccess();
  const organization = await orgDetails();

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Organization</CardTitle>
        <CardDescription>Your company name and contact details. The name is shown across the app.</CardDescription>
      </CardHeader>
      <CardContent>
        <OrganizationForm initial={organization} canEdit={canEdit} />
      </CardContent>
    </Card>
  );
}
