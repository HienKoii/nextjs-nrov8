"use client";

import { usePathname } from "next/navigation";
import LoginBox from "./LoginBox";
import CommunityBox from "./CommunityBox";
import DownloadGame from "./DownloadGame";

export default function Sidebar() {
  const pathname = usePathname();

  // Ẩn toàn bộ Sidebar tại trang thông tin cá nhân
  if (pathname.startsWith("/thong-tin-ca-nhan")) {
    return null;
  }

  return (
    <div className="col-12 col-lg-4 col-xl-auto sidebar-column">
      <div className="d-flex flex-column gap-3">
        <LoginBox />
        <CommunityBox />
        {pathname !== "/tai-game" && <DownloadGame />}
      </div>
    </div>
  );
}
