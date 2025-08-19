"use client"

import { createContext, useCallback, useEffect, useMemo, useState } from "react"

export interface User {
    full_name: string
    gender?: string | null
    phone_number: string
    country_code: string
    avatar_id?: number | null
    profile_picture?: string | null

    country: string
    created_at: string
    profile_completion_percentage: number
    referral_code: string
    signUpBonus: number
    total_score: number

    token?: string
}

interface UserContextType {
    user: User | null | undefined
    setUser: (user: User) => void
}

export const UserContext = createContext<UserContextType>({
    user: null,
    setUser: (user: User) => {},
})

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUserState] = useState<User | null>()

    useEffect(() => {
        if (typeof window !== "undefined") {
            const cached = localStorage.getItem("user") || ""
            if (cached) {
                setUserState(JSON.parse(cached))
            }
        }
    }, [])

    // Memoize the setUser function to avoid unnecessary re-renders
    const setUser = useCallback((user: User) => {
        setUserState(user)
        if (typeof window !== "undefined") {
            localStorage.setItem("user", JSON.stringify(user))
        }
    }, [])

    // Memoize the context value to avoid unnecessary re-renders
    const contextValue = useMemo(() => ({ user, setUser }), [user, setUser])

    return <UserContext value={contextValue}>{children}</UserContext>
}
