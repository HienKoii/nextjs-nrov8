"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const ITEM_ICON_URL = process.env.NEXT_PUBLIC_ITEM_ICON_URL;

export default function GiftcodePage() {
  const [giftcodes, setGiftcodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGiftcodes = async () => {
      try {
        const response = await fetch("/api/giftcode");
        const result = await response.json();

        if (!response.ok || !result.success) {
          toast.error(result.message || "Không thể lấy danh sách giftcode.");
          return;
        }

        setGiftcodes(result.data || []);
      } catch (error) {
        console.error("[GET GIFTCODE]", error);
        toast.error("Lỗi server, vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchGiftcodes();
  }, []);

  const getItems = (detail) => {
    try {
      return typeof detail === "string" ? JSON.parse(detail || "[]") : detail || [];
    } catch {
      return [];
    }
  };

  const getIconUrl = (icon) => {
    if (!icon || !ITEM_ICON_URL) return "";
    return `${ITEM_ICON_URL}${icon}.png`;
  };
  const copyGiftcode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(`Đã sao chép giftcode: ${code}`);
    } catch (error) {
      console.error("[COPY GIFTCODE]", error);
      toast.error("Không thể sao chép giftcode.");
    }
  };
  return (
    <div className="nro-card p-4">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4">
        <h1 className="fs-5 fw-bold mb-0">
          <i className="bi bi-gift me-2 text-warning"></i>
          Danh sách Giftcode
        </h1>

        <span className="giftcode-total">
          <i className="bi bi-ticket-perforated me-1"></i>
          {giftcodes.length} giftcode
        </span>
      </div>

      {loading ? (
        <div className="text-center py-5 text-muted">
          <div className="spinner-border spinner-border-sm me-2" />
          Đang tải giftcode...
        </div>
      ) : giftcodes.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-gift fs-2 d-block mb-2"></i>
          Hiện chưa có giftcode.
        </div>
      ) : (
        <div className="giftcode-list">
          {giftcodes.map((giftcode) => {
            const items = getItems(giftcode.detail);

            return (
              <div className="giftcode-item mb-3" key={giftcode.id}>
                {/* Giftcode header */}
                <div className="giftcode-header">
                  <div className="d-flex align-items-center gap-2">
                    <div className="giftcode-header-icon">
                      <i className="bi bi-gift-fill"></i>
                    </div>

                    <div>
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <div className="giftcode-code">{giftcode.code}</div>

                        <button type="button" className="btn btn-sm btn-outline-warning" onClick={() => copyGiftcode(giftcode.code)} title="Sao chép giftcode">
                          <i className="bi bi-copy"></i>
                        </button>
                      </div>

                      <div className="giftcode-subtitle">Giftcode #{giftcode.id}</div>
                    </div>
                  </div>

                  <span className="giftcode-item-count">{items.length} vật phẩm</span>
                </div>

                {/* Giftcode rewards */}
                <div className="giftcode-body">
                  {items.length === 0 ? (
                    <div className="text-muted small text-center py-3">Giftcode không có vật phẩm.</div>
                  ) : (
                    <div className="row g-3">
                      {items.map((item, index) => (
                        <div className="col-12 col-md-6 col-xl-4" key={`${item.id}-${index}`}>
                          <div className="giftcode-reward">
                            <div className="giftcode-reward-main">
                              <div className="giftcode-icon">
                                {item.icon ? (
                                  <img
                                    src={getIconUrl(item.icon)}
                                    alt={item.name || `Vật phẩm ${item.id}`}
                                    onError={(e) => {
                                      e.currentTarget.style.display = "none";
                                      e.currentTarget.parentElement.classList.add("giftcode-icon-error");
                                    }}
                                  />
                                ) : (
                                  <i className="bi bi-image text-muted"></i>
                                )}
                              </div>

                              <div className="giftcode-reward-info">
                                <div className="giftcode-reward-name">{item.name || `Vật phẩm #${item.id}`}</div>

                                <div className="giftcode-reward-quantity">
                                  <span>Số lượng: </span>
                                  <strong className="text-warning">{Number(item.quantity || 0).toLocaleString("vi-VN")}</strong>
                                </div>
                              </div>
                            </div>

                            {item.options?.length > 0 && (
                              <div className="giftcode-options">
                                {item.options.map((option, optionIndex) => (
                                  <div className="giftcode-option" key={`${option.id}-${optionIndex}`}>
                                    <i className="bi bi-stars me-1"></i>
                                    {option.name || `Option #${option.id}`}
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="giftcode-item-id">ID vật phẩm: {item.id}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
