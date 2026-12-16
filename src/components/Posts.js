"use client";

import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { POST_CATEGORIES } from "@/lib/post-categories";

export default function Posts({ theloai = null }) {
  const pathname = usePathname();

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  const getPosts = async (pageNumber) => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(pageNumber),
      });

      if (theloai !== null) {
        params.set("theloai", String(theloai));
      }

      const response = await fetch(`/api/posts?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setPosts(result.data);
        setPagination(result.pagination);
      }
    } catch (error) {
      console.error("Lỗi lấy bài viết:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts(page);
  }, [page, theloai]);

  const handlePrevious = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (pagination?.hasNextPage) setPage(page + 1);
  };

  const postNavigation = [
    {
      name: "Tất cả bài đăng",
      href: "/",
    },
    ...POST_CATEGORIES.map((category) => ({
      name: category.name,
      href: `/post/category/${category.slug}`,
    })),
  ];

  return (
    <div className="posts-list">
      {/* POST NAVIGATION */}
      <nav className="posts-navigation d-flex align-items-center gap-3 flex-wrap px-1 mb-3">
        {postNavigation.map((item) => {
          const active = pathname === item.href;

          return (
            <Link key={item.href} href={item.href} className={`posts-nav-link  ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* POST LIST */}
      {loading ? (
        <div className="text-center py-4">Đang tải bài viết...</div>
      ) : posts.length === 0 ? (
        <div className="text-center py-4">Chưa có bài viết nào.</div>
      ) : (
        <>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          {/* PAGINATION */}
          {pagination && pagination.totalPages > 1 && (
            <div className="pagination-wrapper">
              <button type="button" className="pagination-btn" onClick={handlePrevious} disabled={!pagination.hasPrevPage || loading}>
                ←
              </button>

              <div className="pagination-info">
                <span>Trang</span>
                <strong>{pagination.page}</strong>
                <span>/</span>
                <span>{pagination.totalPages}</span>
              </div>

              <button type="button" className="pagination-btn" onClick={handleNext} disabled={!pagination.hasNextPage || loading}>
                →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
