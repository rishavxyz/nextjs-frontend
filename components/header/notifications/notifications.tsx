"use client"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "../../ui/button"
import { auth, Server } from "@/lib/server"
import { slog } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function Notification(props: {
  readonly children: React.ReactNode
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>{props.children}</PopoverTrigger>
      <PopoverContent className="bg-overlay max-h-80 w-sm space-y-5 sm:me-2">
        <header className="flex items-center justify-between">
          <p>Notifications</p>
          <Button variant="ghost" size="sm" className="text-primary">
            Select
          </Button>
        </header>
        <ScrollArea className="h-full">
          <Notifications />
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}

function Notifications() {
  auth
    .notification_list("")
    .then((res) => slog("I", "Notifications:", res))
    .catch((err) => slog("E", "error on fetching notifications", err))

  return null
}
