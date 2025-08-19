export interface CategoryCommonData {
  icon: string;
  status: "active" | "inactive";
  name: string;
  meta_title: string;
  meta_description: string;
  h1_tag: string;
}

export interface Category extends CategoryCommonData {
  category_name: string;
  category_id: number;
}

export interface Technology extends CategoryCommonData {
  technology_name: string;
  technology_id: number;
}

export interface CategoryWithTechnology {
  categories: Category[];
  technologies: Technology[];
}
