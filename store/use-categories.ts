import { auth } from "@/lib/server";
import { create } from "zustand";

interface CategoryCommonData {
  icon: string;
  status: "active" | "inactive";
  name: string;
  meta_title: string;
  meta_description: string;
  h1_tag: string;
}

interface CategoryData extends CategoryCommonData {
  category_name: string;
  category_id: number;
}

interface TechnologyData extends CategoryCommonData {
  category_name: string;
  category_id: number;
}

export const useCategories = create<{
  data: {
    categories: CategoryData[];
    technologies: TechnologyData[];
  } | null;
  fetched: boolean;
  error: boolean | string;
  fetchData: () => Promise<void>;
}>((set) => ({
  data: null,
  fetched: false,
  error: false,
  fetchData: async () => {
    auth.listGameCatAndTech().then((res) => {
      if (res.status != 1) set({ error: res?.message || true });
      else set({ error: false, data: res.data, fetched: true });
    });
  },
}));
