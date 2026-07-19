"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard"
import { useAuth } from "@/hooks/useAuth"

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const authState = useAuth((state) => state.authState)
  const isInitialized = useAuth((state) => state.isInitialized)

  React.useEffect(() => {
    if (!isInitialized) {
      return
    }

    if (!authState) {
      router.replace("/login")
    }
  }, [authState, isInitialized, router])

  if (!isInitialized || !authState) {
    return null
  }

  const user = {
    name: authState.user.name ?? authState.user.email ?? "Usuário",
    email: authState.user.email ?? "",
  }

  return <DashboardLayout user={user}>{children}</DashboardLayout>
}
