import { auth } from "@/auth";
import ProfileLayout from "@/components/Profile/ProfileLayout";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="card border-0 shadow-sm profile-card">
        <div className="card-body p-4 text-center">
          <h2 className="fs-5 fw-bold text-nro-brown mb-3">Bạn chưa đăng nhập</h2>
          <a href="/dang-nhap" className="btn btn-primary">
            Đăng nhập
          </a>
        </div>
      </div>
    );
  }

  const account = await prisma.account.findUnique({
    where: {
      id: Number(session.user.id),
    },
    include: {
      player: true,
    },
  });

  if (!account) {
    return <div>Không tìm thấy tài khoản.</div>;
  }

  // Chỉ truyền dữ liệu cần thiết xuống Client Component
  const profile = {
    id: account.id,
    username: account.username,
    is_admin: account.is_admin,
    active: account.active,
    vnd: Number(account.vnd || 0),
    danap: Number(account.danap || 0),
    player: account.player
      ? {
          name: account.player.name,
          gender: account.player.gender,
        }
      : null,
  };

  return <ProfileLayout account={profile} />;
}
