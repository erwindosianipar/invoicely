"use client";

import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import LogoIcon from "@/components/assets/logo-icon";

export function NavigationUser() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <div className="bg-muted-foreground/5 flex flex-col items-center gap-1 rounded-lg p-4 shadow-xs">
          <LogoIcon />
          <div className="instrument-serif text-sm font-semibold">Invoicely</div>
          <p className="text-muted-foreground text-center text-xs">Invoice Generator</p>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
