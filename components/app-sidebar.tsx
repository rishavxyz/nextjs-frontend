"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/server";
import { Category, CategoryWithTechnology, Technology } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { Skeleton } from "./ui/skeleton";
import { slog } from "@/lib/utils";

export function AppSidebar() {
  const staticLinks = [
    { icon: "home.png", href: "/", name: "Home" },
    { icon: "star.png", href: "/games/new", name: "New Games" },
    {
      icon: "recent.png",
      href: "/games/recently-played",
      name: "Recently Played",
    },
    {
      icon: "updated.png",
      href: "/games/updated",
      name: "Updated Games",
    },
  ];

  const [clicked, setClicked] = useState(false);
  const { open, setOpen } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="items-center justify-end">
        <SidebarTrigger className="size-8 self-start" />
      </SidebarHeader>
      <SidebarContent
        className="no-scrollbar"
        // onMouseEnter={() => clicked || setOpen(true)}
        // onMouseLeave={() => clicked || setOpen(false)}
      >
        {/* Static Links */}
        <SidebarGroup>
          <SidebarMenu>
            {staticLinks.map(({ href, icon, name }, i) => (
              <SidebarMenuItem key={i}>
                <SidebarMenuButton tooltip={name} asChild>
                  <Link href={href} aria-label={name}>
                    <Image
                      src={`/assets/nav/${icon}`}
                      width={20}
                      height={20}
                      alt={name}
                      loading="eager"
                    />
                    <span>{name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {/* Other fetched from API links */}
        <DynamicLinks />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}

const DynamicLinks = () => {
  const { data, error, isLoading } = useSWR<CategoryWithTechnology>(
    "listGameCatAndTech",
    () => auth.listGameCatAndTech().then((res) => res.data)
  );

  if (error) {
    slog("E", "DynamicLinks: fetching listGameCatAndTech", error);
    return null;
  }

  useEffect(() => {
    console.log("DynamicLinks mounted");

    return () => console.log("DynamicLinks unmounted");
  }, []);

  const Group = ({
    arr,
    label,
  }: {
    arr: Category[] | Technology[];
    label: string;
  }) => (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {isLoading
          ? [1, 2, 3, 4, 5].map((i) => (
              <SidebarMenuItem key={i}>
                <SidebarMenuButton>
                  <Skeleton className="size-5 rounded-full" />
                  <Skeleton className="h-2 w-full rounded-md" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))
          : arr.map((data, i) => {
              const slug =
                "category_name" in data
                  ? data.category_name
                  : data.technology_name;
              const name = slug.replaceAll("-", " ");
              return (
                <SidebarMenuItem key={i}>
                  <SidebarMenuButton tooltip={name} asChild>
                    <Link
                      href={"/" + slug.toLowerCase()}
                      aria-label={name}
                      className="capitalize"
                    >
                      <Image
                        src={data.icon}
                        width={20}
                        height={20}
                        alt="Icon"
                      />
                      <span>{name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
      </SidebarMenu>
    </SidebarGroup>
  );

  return (
    data && (
      <>
        <Group arr={data.categories} label="Categories" />
        <Group arr={data.technologies} label="Technologies" />
      </>
    )
  );
};
