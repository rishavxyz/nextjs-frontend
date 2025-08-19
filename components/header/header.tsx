"use client"

import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { slugify } from "@/lib/utils"
import {
  BellIcon,
  FlagIcon,
  GiftIcon,
  SearchIcon,
  Users2Icon,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import LoginPpoupBtn from "../login-popup"
import { Button } from "../ui/button"
import Notification from "./notifications/notifications"
import { useUser } from "@/hooks"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { auth } from "@/lib/server"
import useSWR from "swr"

const navlinks: NavLinkProps[] = [
  { name: "Rewards", icon: <GiftIcon /> },
  { name: "Referral", icon: <Users2Icon /> },
  { name: "Leaderboard", icon: <FlagIcon /> },
]

export function Component() {
  const { user } = useUser()

  const { data, isLoading } = useSWR<number>("get-total-visitor-count", () =>
    auth
      .getVisitorCountOnGamePanel()
      .then((res) => res?.data?.[0]?.total_visitors),
  )

  const visitorCount = data ? Intl.NumberFormat().format(data) : "NaN"

  return (
    <>
      <header className="bg-base-200 sticky px-4 py-2">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Image
                className="w-24"
                src="/assets/nav/logo.png"
                width={132}
                height={35}
                alt="Playzhub"
              />
            </Link>
          </div>

          <ul className="flex items-center justify-between gap-1 *:flex *:items-center">
            <li className="gap-4">
              <div className="flex items-center gap-3">
                {isLoading ||
                  (visitorCount != "NaN" && (
                    <span className="text-sm opacity-80">
                      {visitorCount} Visitors
                    </span>
                  ))}
                <div className="bg-overlay flex items-center gap-1 rounded-lg px-3 py-1">
                  <Input
                    transparent
                    className="border-0"
                    placeholder="Search games"
                  />
                  <SearchIcon />
                </div>
              </div>
              <ul className="*:bg-base-300 flex items-center gap-4 *:aspect-square *:rounded-full *:p-2">
                {navlinks.map((props, i) => (
                  <li key={i}>
                    <NavLink preload isLoggedIn={!!user} {...props} />
                  </li>
                ))}
                <li className="cursor-pointer">
                  <Notification>
                    <BellIcon />
                  </Notification>
                </li>
              </ul>
              {user ? (
                <NavLink name="Profile" preload asChild>
                  <Avatar className="size-10">
                    <AvatarImage src={user.profile_picture ?? ""} />
                    <AvatarFallback className="bg-base-300 font-bold">
                      {user.full_name[0]}
                    </AvatarFallback>
                  </Avatar>
                </NavLink>
              ) : (
                <LoginPpoupBtn>
                  <Button>Log In</Button>
                </LoginPpoupBtn>
              )}
            </li>
          </ul>
        </nav>
      </header>
    </>
  )
}

interface NavLinkProps {
  name: string
  href?: string
  icon?: React.ReactElement
  preload?: boolean
  asChild?: boolean
  children?: React.ReactNode
  isLoggedIn?: boolean
}

function NavLink({
  name,
  icon,
  href,
  preload,
  asChild,
  children,
  isLoggedIn,
}: NavLinkProps) {
  href = href || "/" + slugify(name)

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {isLoggedIn ? (
          <Link href={href} aria-label={name} prefetch={preload}>
            {asChild ? children : icon}
          </Link>
        ) : (
          <LoginPpoupBtn>{asChild ? children : icon}</LoginPpoupBtn>
        )}
      </TooltipTrigger>

      <TooltipContent>
        <p>{name}</p>
      </TooltipContent>
    </Tooltip>
  )
}
