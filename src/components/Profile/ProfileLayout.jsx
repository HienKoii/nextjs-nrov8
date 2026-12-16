"use client";

import { useState } from "react";
import Link from "next/link";
import { getGenderName, getPlayerAvatar } from "@/lib/utils";
import ChangePassword from "./ChangePassword";
import NapTien from "./NapTien";

const menuItems = [
  {
    id: "profile",
    title: "Thông tin cá nhân",
    icon: "bi-person-circle",
  },
  {
    id: "change-password",
    title: "Đổi mật khẩu",
    icon: "bi-shield-lock",
  },
  {
    id: "deposit",
    title: "Nạp tiền",
    icon: "bi-wallet2",
  },
  {
    id: "deposit-history",
    title: "Lịch sử nạp tiền",
    icon: "bi-receipt",
  },
];

export default function ProfileLayout({ account }) {
  const [activeTab, setActiveTab] = useState("profile");

  const player = account.player;

  return (
    <div className="profile-layout">
      <div className="row g-3">
        {/* SIDEBAR */}
        <div className="col-lg-3">
          <div className="card border-0 shadow-sm profile-card h-100">
            <div className="card-body p-3">
              {/* MENU */}
              <div className="d-flex flex-column gap-1">
                {menuItems.map((item) => (
                  <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} className={`btn text-start d-flex align-items-center gap-2 profile-menu-item ${activeTab === item.id ? "active" : ""}`}>
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.title}</span>
                  </button>
                ))}

                <hr className="profile-divider mb-4" />

                <Link href="/" className="btn btn-outline-secondary w-100">
                  <i className="bi bi-house me-2"></i>
                  Về trang chủ
                </Link>

                {/* LOGOUT */}

                <button
                  type="button"
                  className="btn btn-danger w-100"
                  onClick={() =>
                    signOut({
                      callbackUrl: "/",
                    })
                  }
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="col-lg-9">
          <div className="card border-0 shadow-sm profile-card">
            <div className="card-body p-4">
              {/* USER INFO */}
              {/* AVATAR */}
              <div className="profile-avatar-wrapper d-flex flex-column align-items-center text-center gap-2">
                <div className="profile-avatar-border">
                  <div className="profile-avatar">
                    <img src={getPlayerAvatar(player)} alt="Avatar" />
                  </div>
                </div>

                <h5 className="fw-bold text-nro-brown mb-0">{account.username}</h5>
              </div>

              <hr className="profile-divider mb-4" />

              {/* PROFILE */}
              {activeTab === "profile" && <ProfileInfo account={account} player={player} />}

              {/* CHANGE PASSWORD */}
              {activeTab === "change-password" && <ChangePassword />}

              {/* DEPOSIT */}
              {activeTab === "deposit" && <NapTien account={account} />}

              {/* DEPOSIT HISTORY */}
              {activeTab === "deposit-history" && (
                <div>
                  <h5 className="fw-bold text-nro-brown mb-1">Lịch sử nạp tiền</h5>

                  <p className="text-muted small">Theo dõi lịch sử nạp tiền.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* PROFILE INFO */
function ProfileInfo({ account, player }) {
  const rows = [
    {
      label: "ID tài khoản",
      value: account.id,
    },
    {
      label: "Tên nhân vật",
      value: player?.name || "Chưa có nhân vật",
    },
    ...(player
      ? [
          {
            label: "Hành tinh",
            value: getGenderName(player.gender),
          },
        ]
      : []),
    {
      label: "Số dư",
      value: `${account.vnd.toLocaleString("vi-VN")} VNĐ`,
      className: "text-success",
    },
    {
      label: "Đã nạp",
      value: `${account.danap.toLocaleString("vi-VN")} VNĐ`,
    },
    {
      label: "Trạng thái",
      value: account.active ? "Đã kích hoạt" : "Chưa kích hoạt",
      className: account.active ? "text-success" : "text-danger",
    },
    {
      label: "Quyền hạn",
      value: account.is_admin ? "Quản trị viên" : "Thành viên",
      className: account.is_admin ? "text-danger" : "",
    },
  ];

  return (
    <>
      <div className="d-flex flex-column gap-3">
        {rows.map((item) => (
          <div key={item.label} className="d-flex justify-content-between align-items-center gap-3 small">
            <span className="text-muted fw-medium">{item.label}:</span>

            <span className={`text-nro-brown fw-bold text-end ${item.className || ""}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </>
  );
}
