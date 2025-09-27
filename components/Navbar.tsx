import React from "react";
import { SidebarTrigger } from "./ui/sidebar";

const HEADER_HEIGHT_CLASS = "h-14";

const Navbar = () => {
  return (
    <div className="flex flex-col">
      <nav
        className={`flex ${HEADER_HEIGHT_CLASS} shrink-0 items-center gap-1 border-b bg-background px-4`}
      >
        <SidebarTrigger className="size-7 hover:bg-accent hover:text-accent-foreground" />

        <div role="none" className="bg-border shrink-0 w-px mx-2 h-4" />

        <h1 className="text-xl font-semibold">Dashboard</h1>
      </nav>
    </div>
  );
};

export default Navbar;