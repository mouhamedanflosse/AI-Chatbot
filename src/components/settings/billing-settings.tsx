import { getUserPlan } from "@afs/actions/settings";
import React from "react";
import InterfaceTheme from "./interface-theme";
import ChangePassword from "./change-password";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@afs/components/ui/card";
import { Button } from "@afs/components/ui/button";

const BillingSettings = async () => {
  const plan = await getUserPlan();

  return (
    
      <div className="flex w-full flex-col md:flex-row gap-4">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Billing settings</CardTitle>
            <CardDescription>
              Add payment information, upgrade and modify your plan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mt-2 h-36 flex items-center justify-center border-2 border-dashed rounded-md">
              <Button variant="outline">Upgrade Plan</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="w-72">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mt-1 text-lg font-semibold">
              {plan?.subscription?.plan ?? "No plan"}
            </div>
            <ul className="mt-3 text-sm text-muted-foreground space-y-1">
              <li>1 domain</li>
              <li>10 contacts</li>
              <li>10 Emails per month</li>
            </ul>
          </CardContent>
        </Card>
      </div>

  );
};

export default BillingSettings;
