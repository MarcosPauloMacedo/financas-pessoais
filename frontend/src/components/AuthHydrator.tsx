"use client"

import * as React from "react"
import { useAuth } from "@/hooks/useAuth"

export function AuthHydrator() {
  const initialize = useAuth((state) => state.initialize)

  React.useEffect(() => {
    initialize()
  }, [initialize])

  return null
}
