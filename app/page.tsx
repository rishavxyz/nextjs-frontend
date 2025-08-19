"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Skeleton } from "@/components/ui/skeleton"
import { cn, slog } from "@/lib/utils"
import { HeartIcon, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import useSWR from "swr"
import { auth } from "@/lib/server"

const Placeholder = (props: { count?: number; className?: string }) => {
  const count = props.count ?? 1

  return new Array(count)
    .map((_, i) => i + 1)
    .map((i) => (
      <Skeleton
        key={i}
        className={cn("aspect-[5/3] w-3xs rounded-xl", props.className)}
      />
    ))
}

export default function Homepage() {
  const {
    data: categoryWiseGame,
    isLoading,
    error,
  } = useSWR("category-wise-games", () =>
    auth.categorywiseGame().then((res) => res),
  )

  if (error) {
    return <Placeholder />
  }

  if (isLoading || !categoryWiseGame) {
    return <Placeholder />
  }

  slog("I", "Category Wise Game Data:", categoryWiseGame)

  const featuredGames = categoryWiseGame.data.find(
    (v) => v.category_name.toLowerCase() == "top games played",
  )
  const otherGames = categoryWiseGame.data
    .filter((v) => v.category_name.toLowerCase() != "top games played")
    .flatMap((v) => v.games)

  return (
    <div className="space-y-5 p-5">
      <section className="relative w-full space-y-5 overflow-clip">
        <h1 className="text-2xl">Top Played Games</h1>
        {!featuredGames ? (
          <Placeholder count={5} />
        ) : (
          <GameCard
            games={featuredGames.games}
            carousel
            titleHeight="text-lg"
          />
        )}
      </section>

      <section className="relative w-full space-y-5 overflow-clip">
        <h1 className="text-2xl">All Games</h1>

        <ul className="grid grid-cols-4 gap-4">
          <GameCard games={otherGames} as="li" />
        </ul>
      </section>
    </div>
  )
}

function GameCard({
  games,
  className,
  carousel,
  as,
  titleHeight,
}: {
  games: unknown[]
  className?: string
  carousel?: boolean
  as?: React.ElementType
  titleHeight?: string
}) {
  const Wrapper = as ?? "div"
  const [autoplayIndex, setAutoplayIndex] = useState<number | null>(null)

  useEffect(() => {
    if (games.length === 0) return

    const playRandomGame = () => {
      const randomIndex = Math.floor(Math.random() * games.length)
      setAutoplayIndex(randomIndex)
    }

    playRandomGame() // Start immediately

    const interval = setInterval(playRandomGame, 10000) // Change every 10s

    return () => clearInterval(interval)
  }, [games])

  if (carousel) {
    return (
      <Carousel opts={{ align: "start", startIndex: 0 }}>
        <CarouselContent>
          {games.map((game, index) => (
            <CarouselItem key={index} className="basis-sm">
              <GameCardItem
                game={game}
                isAutoplay={index == autoplayIndex}
                className={className}
                titleHeight={titleHeight}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    )
  }

  return games.map((game, index) => (
    <Wrapper key={index}>
      <GameCardItem
        game={game}
        isAutoplay={index == autoplayIndex}
        className={className}
        titleHeight={titleHeight}
      />
    </Wrapper>
  ))
}

function GameCardItem({
  game,
  isAutoplay,
  className,
  titleHeight,
}: {
  game: Record<string, any>
  isAutoplay: boolean
  className?: string
  titleHeight?: string
}) {
  const [isHovered, setIsHovered] = useState(false)
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    hoverTimeout.current = setTimeout(() => {
      setIsHovered(true)
    }, 300)
  }

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    setIsHovered(false)
  }

  // Show video if hovered or autoplayed
  const shouldPlayVideo = (isHovered || isAutoplay) && !!game.video_url

  return (
    <div
      className="group overflow-clip"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={cn(
          "bg-base-200 relative aspect-[16/9] overflow-clip rounded-xl",
          className,
        )}
      >
        <div className="absolute inset-0 size-full">
          <Image
            src={game.cover_picture}
            width={800}
            height={800}
            alt={game.title}
            className="max-w-full object-cover"
          />
        </div>

        {shouldPlayVideo && (
          <div className="absolute inset-0 z-1 size-full">
            <video
              src={game.video_url}
              autoPlay
              loop
              muted
              className="size-full object-cover"
            />
          </div>
        )}

        <div className="black-overlay-fade absolute inset-0 isolate z-2 opacity-0 transition-opacity duration-75 hover:opacity-100">
          <ul className="flex h-full flex-col justify-between gap-3 px-3 py-1.5 text-sm font-medium">
            <li className="space-y-1">
              <div className="flex gap-2">
                {game.tag?.toLowerCase() === "new" && (
                  <Badge variant="secondary">new</Badge>
                )}
                <p className={cn("font-semibold", titleHeight)}>{game.title}</p>
              </div>
              <div className="flex gap-1">
                <StarIcon className="fill-primary stroke-primary size-4 pt-[1px]" />
                <span className="font-semibold">{game.admin_rating}</span>
              </div>
            </li>
            <li className="h-full">
              <Link href="/" className="block h-full" />
            </li>
            <li className="flex items-end justify-between gap-1">
              <ul className="flex flex-wrap gap-1.5">
                {(game.category as string[]).map((s, i) => (
                  <li key={i}>
                    <Badge variant="outline" className="capitalize">
                      {s.replace(/[-_]games$/, "").replaceAll(/[-_]/g, " ")}
                    </Badge>
                  </li>
                ))}
              </ul>
              <div className="flex shrink-0 items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="size-8 transform-gpu transition-transform hover:scale-110 active:scale-90"
                >
                  <HeartIcon
                    className={
                      game.is_favourite ? "fill-primary" : "fill-white"
                    }
                  />
                </Button>
                <Link href="/">
                  <Button size="sm">Play Now</Button>
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
