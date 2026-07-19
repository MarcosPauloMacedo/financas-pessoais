"use client"

import * as React from "react"
import { SidebarProvider } from "@/hooks/useSidebar"
import { DashboardSidebar } from "./DashboardSidebar"
import { DashboardNavbar } from "./DashboardNavbar"
import { AssistantChat } from "@/components/assistant"

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
  user?: {
    name: string
    email: string
    avatar?: string
  }
}

export function DashboardLayout({ children, title, user }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Navbar */}
          <DashboardNavbar title={title} user={user} />

          {/* Page content */}
          <main className="flex-1 overflow-y-auto bg-muted/10 p-6">
            {children}
          </main>
        </div>
      </div>
      <AssistantChat />
    </SidebarProvider>
  )
}
