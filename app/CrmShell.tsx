"use client";

import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Warehouse } from "./components/Warehouse";
import { Deliveries } from "./components/Deliveries";
import { Orders } from "./components/Orders";
import { Clients } from "./components/Clients";
import { Analytics } from "./components/Analytics";

type RouteKey =
  | "dashboard"
  | "warehouse"
  | "deliveries"
  | "orders"
  | "clients"
  | "analytics";

const routeComponents: Record<RouteKey, JSX.Element> = {
  dashboard: <Dashboard />,
  warehouse: <Warehouse />,
  deliveries: <Deliveries />,
  orders: <Orders />,
  clients: <Clients />,
  analytics: <Analytics />,
};

type CrmShellProps = {
  route: RouteKey;
};

export function CrmShell({ route }: CrmShellProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-auto pt-16 lg:pt-0">
        {routeComponents[route]}
      </main>
    </div>
  );
}
