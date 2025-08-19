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
import { cn } from "@/lib/utils"
import { HeartIcon, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React from "react"

const categoryWiseGame = {
  status: 1,
  data: [
    {
      category_id: 0,
      category_name: "Top Games Played",
      icon: "",
      games: [
        {
          id: 214,
          tag: "old",
          title: "Pizza_Ready",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PizzaReady/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:18:10.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617090022PizzaReady.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 156,
          tag: "old",
          title: "Jam-Escape",
          h1_tag: null,
          graphic: "2D",
          category: ["puzzle-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/BusEscape/",
          platform: ["Web", "Mobile", "Windows"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1743574475102western-shooter-battle-gun-duel-landscape-205x11530fps.mp4",
          created_at: "2025-04-24 06:40:36.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>Jam Escape game</p>",
          is_featured: 0,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745653507105Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1745477097472Banner_436X286.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 158,
          tag: "old",
          title: "Carom_Royale",
          h1_tag: null,
          graphic: "2D",
          category: ["sports-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/Carrom_Cocos/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 07:17:37.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745738257004Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016831376Carom-Royale.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 223,
          tag: "new",
          title: "Swing-Master-Poka",
          h1_tag: null,
          graphic: "2D",
          category: ["adventure-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/SeeSaw-SwingMasterPoka/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-25 12:36:51.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447011569swing_master_poka_mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.8,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447011569swing_master_poka.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 217,
          tag: "old",
          title: "Cross-N-Dash",
          h1_tag: null,
          graphic: "3D",
          category: ["running-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CrossyRoad/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url: "",
          created_at: "2025-07-14 14:38:46.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752503926851Cross-N-Dash_Mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.9,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1752503926847Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752503926850Cross-N-Dash.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 224,
          tag: "new",
          title: "Fruit-Chop",
          h1_tag: null,
          graphic: "2D",
          category: ["actions-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/JustGame-FruitNinja/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-25 12:50:31.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447831336fruit_chop_mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.8,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447831335fruit_chop.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 218,
          tag: "old",
          title: "Connect-Word",
          h1_tag: "Connext Word",
          graphic: "2D",
          category: ["words-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/WordThreadPlayzhub/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-15 13:32:16.000000",
          meta_title: "aa",
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752586336216word_connect.png",
          description: "<p>Endless word puzzle game</p>",
          is_featured: 1,
          admin_rating: 4.9,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752586336201word_connect.png",
          game_orientation: "portrait",
          meta_description: "aaa",
        },
        {
          id: 159,
          tag: "old",
          title: "Snake-Ladder",
          h1_tag: null,
          graphic: "2D",
          category: ["puzzle-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/SnakeLadder/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 07:27:29.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745738849049Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017203263Snake-Ladder.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 54,
          tag: "old",
          title: "Jump-It-Right",
          h1_tag: null,
          graphic: "2D",
          category: ["adventure-games"],
          game_url:
            "https://game.redappletech.info/ThinkTrek_Games/JumpItRight",
          platform: ["Web", "Mobile"],
          developer: "Red Apple Technologies Pvt. Ltd.",
          video_url: "",
          created_at: "2024-10-23 12:41:57.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture: "",
          description:
            "<p>Play the Fun game of making the jumps right and to the precise.</p>",
          is_featured: 0,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1731421152460jumpitright.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1731418416817JumpItRight.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 176,
          tag: "old",
          title: "Road-Runner",
          h1_tag: null,
          graphic: "3D",
          category: ["running-games"],
          game_url:
            "https://staginglocal.redappletech.com/html-games/Playzhub/development/RoadRunner",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url: "https://example.com",
          created_at: "2025-05-06 10:26:13.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>Road Runner game<br></p>",
          is_featured: 1,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017168267Road-Runner.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 38,
      category_name: "actions-games",
      icon: "1735810778011-813474778-Color.png",
      games: [
        {
          id: 224,
          tag: "new",
          title: "Fruit-Chop",
          h1_tag: null,
          graphic: "2D",
          category: ["actions-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/JustGame-FruitNinja/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-25 12:50:31.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447831336fruit_chop_mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.8,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447831335fruit_chop.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 180,
          tag: "old",
          title: "Count Masters Crowd Evolution",
          h1_tag: null,
          graphic: "2D",
          category: ["actions-games"],
          game_url:
            "https://staginglocal.redappletech.com/html-games/Playzhub/development/CountMasters",
          platform: ["Desktop"],
          developer: "Red Apple Technologies",
          video_url: "https://example.com",
          created_at: "2025-05-07 13:12:31.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.1,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017328948Count-Masters.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 39,
      category_name: "adventure-games",
      icon: "1735810986918-285001814-Adventure.png",
      games: [
        {
          id: 54,
          tag: "old",
          title: "Jump-It-Right",
          h1_tag: null,
          graphic: "2D",
          category: ["adventure-games"],
          game_url:
            "https://game.redappletech.info/ThinkTrek_Games/JumpItRight",
          platform: ["Web", "Mobile"],
          developer: "Red Apple Technologies Pvt. Ltd.",
          video_url: "",
          created_at: "2024-10-23 12:41:57.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture: "",
          description:
            "<p>Play the Fun game of making the jumps right and to the precise.</p>",
          is_featured: 0,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1731421152460jumpitright.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1731418416817JumpItRight.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 223,
          tag: "new",
          title: "Swing-Master-Poka",
          h1_tag: null,
          graphic: "2D",
          category: ["adventure-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/SeeSaw-SwingMasterPoka/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-25 12:36:51.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447011569swing_master_poka_mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.8,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753447011569swing_master_poka.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 41,
      category_name: "puzzle-games",
      icon: "1735810809633-899850123-puzzle (1).png",
      games: [
        {
          id: 156,
          tag: "old",
          title: "Jam-Escape",
          h1_tag: null,
          graphic: "2D",
          category: ["puzzle-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/BusEscape/",
          platform: ["Web", "Mobile", "Windows"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1743574475102western-shooter-battle-gun-duel-landscape-205x11530fps.mp4",
          created_at: "2025-04-24 06:40:36.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>Jam Escape game</p>",
          is_featured: 0,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745653507105Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1745477097472Banner_436X286.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 159,
          tag: "old",
          title: "Snake-Ladder",
          h1_tag: null,
          graphic: "2D",
          category: ["puzzle-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/SnakeLadder/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 07:27:29.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745738849049Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017203263Snake-Ladder.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 42,
      category_name: "sports-games",
      icon: "1735811020684-824748336-Sports.png",
      games: [
        {
          id: 158,
          tag: "old",
          title: "Carom_Royale",
          h1_tag: null,
          graphic: "2D",
          category: ["sports-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/Carrom_Cocos/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 07:17:37.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745738257004Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016831376Carom-Royale.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 44,
      category_name: "running-games",
      icon: "1735812488574-398444943-running.png",
      games: [
        {
          id: 176,
          tag: "old",
          title: "Road-Runner",
          h1_tag: null,
          graphic: "3D",
          category: ["running-games"],
          game_url:
            "https://staginglocal.redappletech.com/html-games/Playzhub/development/RoadRunner",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url: "https://example.com",
          created_at: "2025-05-06 10:26:13.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>Road Runner game<br></p>",
          is_featured: 1,
          admin_rating: 4.6,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017168267Road-Runner.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 217,
          tag: "old",
          title: "Cross-N-Dash",
          h1_tag: null,
          graphic: "3D",
          category: ["running-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CrossyRoad/",
          platform: ["Web"],
          developer: "Red Apple",
          video_url: "",
          created_at: "2025-07-14 14:38:46.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752503926851Cross-N-Dash_Mob.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 4.9,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1752503926847Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752503926850Cross-N-Dash.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 46,
      category_name: "words-games",
      icon: "1735814641647-960117721-scrabble.png",
      games: [
        {
          id: 218,
          tag: "old",
          title: "Connect-Word",
          h1_tag: "Connext Word",
          graphic: "2D",
          category: ["words-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/WordThreadPlayzhub/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url:
            "https://demo.playzhub.com/ragame-assets/platform_video/1731420603466supermonkey.mp4",
          created_at: "2025-07-15 13:32:16.000000",
          meta_title: "aa",
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752586336216word_connect.png",
          description: "<p>Endless word puzzle game</p>",
          is_featured: 1,
          admin_rating: 4.9,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1752586336201word_connect.png",
          game_orientation: "portrait",
          meta_description: "aaa",
        },
      ],
    },
    {
      category_id: 72,
      category_name: "Prototype-games",
      icon: "1745644377275-749935248-Group 26882.png",
      games: [
        {
          id: 197,
          tag: "old",
          title: "Chekers",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CheckersClash/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-15 07:46:06.000000",
          meta_title: null,
          technology: ["PixiJS"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747295166937Banner_PSD.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 196,
          tag: "old",
          title: "Attack-Hole",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/AttackHole-BlackHole/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-15 07:30:08.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747294208343Attack-Hole.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 195,
          tag: "old",
          title: "Paper IO",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/paperio/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-15 07:16:12.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751434744914Paper-IO.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747293372780Paper-IO.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 194,
          tag: "old",
          title: "Color-Switch",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/ColorSwitch/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-15 06:50:08.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747291808777Color-Switch.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 204,
          tag: "old",
          title: "Robbery-Bob",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/RobberyBob/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-29 08:01:43.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 1.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748505703139Robbery-Bob.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 178,
          tag: "old",
          title: "Tall-Man-Run",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/TallManRun/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-05-07 12:14:09.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1746620048649Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017234283Tall-Man-Run.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 177,
          tag: "old",
          title: "Coffee-Pack",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url: "http://game.redappletech.info/CoffeePack_V3/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-05-07 12:09:59.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1746619799595Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016849829Coffee-Pack.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 201,
          tag: "old",
          title: "Maze-Puzzle",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/RelaxingGame/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-29 01:48:11.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748587233930Maze-Puzzle-Mobile.png",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: "2025-05-30",
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748483291743Maze-Puzzle.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 167,
          tag: "old",
          title: "Golf-Battle",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/html-games/Playzhub/development/GolfBattle/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-28 02:25:47.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745807172974Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016945301Golf-Battle.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 166,
          tag: "old",
          title: "Last-War",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/LastWarSurvival/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-28 02:19:57.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745806797193Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017003461Last-War.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 165,
          tag: "old",
          title: "Stack-Ball",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/html-games/Playzhub/development/StackBall/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 16:07:37.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745770057732Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017219997Stack-Ball.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 164,
          tag: "old",
          title: "Hunter-Assassin",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/Hunter_Assassin/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 15:59:31.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745769571779Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016970445Hunter-Assassin.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 163,
          tag: "old",
          title: "Delivery-it",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/DeliverIt3D/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 15:52:28.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745769148391Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016922549Delivery-It.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 162,
          tag: "old",
          title: "Merge-Design",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/MergeCraze/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 15:47:33.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745768853124Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017025790Merge-Design.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 161,
          tag: "old",
          title: "Mini-Football",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/MiniFootball/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 15:43:32.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745768612351Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017043608Mini-Football.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 160,
          tag: "old",
          title: "Pocket-Pool",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PocketPool/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-27 15:39:37.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745768377458Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747017061248Pocket-Pool.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 157,
          tag: "old",
          title: "Fun_Race_Clone",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/FunRace3D/",
          platform: ["Web"],
          developer: "Red Apple Technology",
          video_url: "",
          created_at: "2025-04-26 07:03:06.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>Prototype</p>",
          is_featured: 0,
          admin_rating: 1.2,
          is_favourite: 0,
          last_updated: null,
          video_upload:
            "https://dev-api.playzhub.com/assets/platform_video/1745651326161Wip-Video.mp4",
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1747016745675Fun-Race.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 214,
          tag: "old",
          title: "Pizza_Ready",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PizzaReady/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:18:10.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617090022PizzaReady.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 226,
          tag: "new",
          title: "Candy_Blast_Saga",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CandyBlastSaga/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-25 15:18:01.000000",
          meta_title: null,
          technology: ["Construct"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753456681424CandyBlast.png",
          description: "<p>This game is bought and Made in construct</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753456681423CandyBlast.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 225,
          tag: "new",
          title: "8BallPool",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/8BallPool/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-25 15:15:49.000000",
          meta_title: null,
          technology: ["Construct"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/17534565497278BallPool.png",
          description: "<p>This game is bought and made in Construct&nbsp;</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/17534565497118BallPool.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 222,
          tag: "new",
          title: "2048-Merge-The-Block",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url: "https://game.redappletech.info/2048-MergeTheBlock/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-25 06:45:55.000000",
          meta_title: null,
          technology: ["Phaser"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/17534259559722048.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/17534259559712048.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 221,
          tag: "new",
          title: "Maze_Puzzle",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/RelaxingGame/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-24 14:36:58.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367818322MazePuzzle.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367818321MazePuzzle.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 220,
          tag: "new",
          title: "Wood_Screw_Puzzle",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/WoodScrewPuzzle/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-24 14:34:43.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367683184woodScrewPuzzle.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367683184woodScrewPuzzle.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 219,
          tag: "new",
          title: "EDM_Blocks",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/EDMTilesHop/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-24 14:32:13.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367533687EDM_Blocks.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753367533663EDM_Blocks.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 216,
          tag: "old",
          title: "Farm_Legends",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PlayzHub-FarmLegend/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:20:23.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617223491FarmLegends.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 215,
          tag: "old",
          title: "Park_Them_All",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/ParkThemAll/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:19:29.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617169095ParkThemAll.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 202,
          tag: "old",
          title: "Where-is-My-Water",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/whereismywater/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-29 07:50:16.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748522791496celebration_firework.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748505016903where-is-my-water.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 213,
          tag: "old",
          title: "Tennis",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/TennisMobile/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:16:52.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617012047Tennis3D.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 212,
          tag: "old",
          title: "Goods-Puzzle",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/GoodsPuzzle/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-06-24 06:17:39.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1750745859693GoodsPuzzle.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 211,
          tag: "old",
          title: "Cubic-Lands",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CubicLandsreplica-PlayzHub/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-06-24 06:16:21.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1750745781860Cubic_Lands.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 209,
          tag: "old",
          title: "Tangle_Rope",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/TangleRope3D/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-06-16 05:44:34.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1750079997771TangleRope.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 208,
          tag: "old",
          title: "Coffee_Mania",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/CoffeeMania/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-06-16 05:42:38.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1750079976254Coffee_Mania.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 207,
          tag: "old",
          title: "Ground-Digger",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/GroundDigger/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-06-16 05:37:13.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1750079947425Ground-Digger.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 205,
          tag: "old",
          title: "Traffic-3D",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/Traffix-3D/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-29 08:08:48.000000",
          meta_title: null,
          technology: ["Cocos"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1749883908924banner.jpg",
          description: "<p>TBD</p>",
          is_featured: 1,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748506128566Traffic-3D.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 227,
          tag: "new",
          title: "Jetpack_Joyride",
          h1_tag: "JT",
          graphic: "2D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/JetpackAdventure/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-25 15:19:14.000000",
          meta_title: "Play JT",
          technology: ["Construct"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753456754021JetpackAdventure.png",
          description: "<p>This game is bought and developed in Construct</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1753456754010JetpackAdventure.png",
          game_orientation: "landscape",
          meta_description: "abcd",
        },
        {
          id: 203,
          tag: "old",
          title: "Aqua-Park",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/Aquapark/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-05-29 07:56:46.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748505406019Aqua-Park.png",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 1.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1748505406007Aqua-Park.png",
          game_orientation: "portrait",
          meta_description: null,
        },
      ],
    },
    {
      category_id: 73,
      category_name: "In-Development-games",
      icon: "1745738026990-890148722-Layer_1.png",
      games: [
        {
          id: 213,
          tag: "old",
          title: "Tennis",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/TennisMobile/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:16:52.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617012047Tennis3D.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 214,
          tag: "old",
          title: "Pizza_Ready",
          h1_tag: null,
          graphic: "3D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PizzaReady/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:18:10.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617090022PizzaReady.png",
          game_orientation: "landscape",
          meta_description: null,
        },
        {
          id: 215,
          tag: "old",
          title: "Park_Them_All",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/ParkThemAll/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:19:29.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617169095ParkThemAll.png",
          game_orientation: "portrait",
          meta_description: null,
        },
        {
          id: 216,
          tag: "old",
          title: "Farm_Legends",
          h1_tag: null,
          graphic: "2D",
          category: ["Prototype-games", "In-Development-games"],
          game_url:
            "https://staginglocal.redappletech.com/playzhub/development/PlayzHub-FarmLegend/",
          platform: ["Web"],
          developer: "Red Apple Technologies",
          video_url:
            "https://staginglocal.redappletech.com/ragame-assets/platform_video/1745738257004Wip-Video.mp4",
          created_at: "2025-07-04 08:20:23.000000",
          meta_title: null,
          technology: ["Unity"],
          app_picture: "",
          description: "<p>TBD</p>",
          is_featured: 0,
          admin_rating: 2.5,
          is_favourite: 0,
          last_updated: null,
          video_upload: null,
          cover_picture:
            "https://dev-api.playzhub.com/assets/platform_thumbnail/1751617223491FarmLegends.png",
          game_orientation: "landscape",
          meta_description: null,
        },
      ],
    },
  ],
  message: "Category wise game retrieved successfully",
}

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
  if (categoryWiseGame.status != 1) {
    return <Placeholder />
  }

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
          <GameCard games={featuredGames.games} carousel />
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
}: {
  games: (typeof categoryWiseGame)["data"][0]["games"]
  className?: string
  carousel?: boolean
  as?: React.ElementType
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
      />
    </Wrapper>
  ))
}

function GameCardItem({
  game,
  isAutoplay,
  className,
}: {
  game: Record<string, any>
  isAutoplay: boolean
  className?: string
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
                <p className="text-lg font-semibold">{game.title}</p>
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
