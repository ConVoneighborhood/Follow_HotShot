import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const revalidate = 60;
export const metadata: Metadata = { title: "Music" };

export default function Page() {
  return <CategoryPage slug="music" />;
}
