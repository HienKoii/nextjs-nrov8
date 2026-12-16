import Link from "next/link";
import { auth } from "@/auth";
import { getPlayerAvatar } from "@/lib/utils";
import Logo from "./Logo";

export default async function HeroAvatar() {
  const session = await auth();

  const player = session?.user?.player;
  const isLoggedIn = !!session?.user;
  const avatar = isLoggedIn ? getPlayerAvatar(player) : "/imgs/icons/login_icon.png";

  return (
    <div className="hero-avatar-wrapper">
      <div className="hero-avatar-pulse" />

      <Link href={isLoggedIn ? "/thong-tin-ca-nhan" : "/dang-nhap"} className="hero-avatar d-block">
        <img src={avatar} alt={isLoggedIn ? "Avatar" : "Đăng nhập"} />
      </Link>
    </div>
  );
}
