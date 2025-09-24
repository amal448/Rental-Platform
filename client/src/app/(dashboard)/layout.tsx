"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/AppSidebar";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";

const DashboardLayoutContent = ({ children, userType }: any) => {
  const { open } = useSidebar(); // 👈 get open from context

  return (
    <div
      style={{
        marginTop: `${NAVBAR_HEIGHT}px`,
        // marginLeft: open ? "14rem" : "14rem",
        transition: "margin-left 0.3s",
      }}
    >
      <main className="flex ">
        <Sidebar userType={userType} />
        <div className={`flex-grow p-4 md:md:ml-56`}>{children}</div>
      </main>
    </div>
  );
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authUser) {
      const userRole = authUser.userRole?.toLowerCase();
      if (
        (userRole === "manager" && pathname.startsWith("/tenants")) ||
        (userRole === "tenant" && pathname.startsWith("/managers"))
      ) {
        router.push(
          userRole === "manager"
            ? "/managers/properties"
            : "/tenants/favorites",
          { scroll: false }
        );
      } else {
        setIsLoading(false);
      }
    }
  }, [authUser, router, pathname]);

  if (authLoading || isLoading) return <>Loading...</>;
  if (!authUser?.userRole) return null;

  return (
    <SidebarProvider>
      <Navbar />
      <DashboardLayoutContent
        userType={authUser.userRole.toLowerCase()}
        children={children}
      />
    </SidebarProvider>
  );
};

export default DashboardLayout;
