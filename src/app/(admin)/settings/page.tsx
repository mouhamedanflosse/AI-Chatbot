import React from "react";
import BillingSettings from "@afs/components/settings/billing-settings";
import InterfaceTheme from "@afs/components/settings/interface-theme";
import ChangePassword from "@afs/components/settings/change-password";

export default function Settings() {
  return (
    <div className="flex w-full flex-col gap-6">
      <BillingSettings />
      <InterfaceTheme />

      <ChangePassword />
    </div>
  );
}
