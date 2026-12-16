import Posts from "@/components/Posts";
import { POST_CATEGORIES } from "@/lib/post-categories";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }) {
  const { category } = await params;

  const currentCategory = POST_CATEGORIES.find((item) => item.slug === category);

  if (!currentCategory) {
    notFound();
  }

  return <Posts key={currentCategory.slug} theloai={currentCategory.theloai} />;
}
