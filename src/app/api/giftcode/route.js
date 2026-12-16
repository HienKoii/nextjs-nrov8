import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const giftcodes = await prisma.giftcode.findMany({
      orderBy: {
        id: "asc",
      },
    });

    // Parse detail của tất cả giftcode
    const parsedGiftcodes = giftcodes.map((giftcode) => ({
      ...giftcode,
      items: JSON.parse(giftcode.detail || "[]"),
    }));

    // Lấy tất cả ID vật phẩm
    const itemIds = [...new Set(parsedGiftcodes.flatMap((giftcode) => giftcode.items.map((item) => Number(item.id))))];

    // Lấy tất cả ID option
    const optionIds = [...new Set(parsedGiftcodes.flatMap((giftcode) => giftcode.items.flatMap((item) => (item.options || []).map((option) => Number(option.id)))))];

    // Query thông tin vật phẩm và option
    const [templates, optionTemplates] = await Promise.all([
      prisma.item_template.findMany({
        where: {
          id: { in: itemIds },
        },
        select: {
          id: true,
          icon_id: true,
          NAME: true,
        },
      }),

      prisma.item_option_template.findMany({
        where: {
          id: { in: optionIds },
        },
        select: {
          id: true,
          NAME: true,
        },
      }),
    ]);

    // Map vật phẩm
    const templateMap = new Map(
      templates.map((item) => [
        item.id,
        {
          icon: item.icon_id,
          name: item.NAME,
        },
      ]),
    );

    // Map option
    const optionMap = new Map(optionTemplates.map((option) => [option.id, option.NAME]));

    // Tạo kết quả
    const result = parsedGiftcodes.map((giftcode) => ({
      id: giftcode.id,
      code: giftcode.code,

      detail: JSON.stringify(
        giftcode.items.map((item) => {
          const template = templateMap.get(Number(item.id));

          return {
            ...item,
            name: template?.name ?? "Không xác định",
            icon: template?.icon ?? 0,

            options: (item.options || []).map((option) => {
              const optionName = optionMap.get(Number(option.id));

              return {
                ...option,
                name: optionName ? optionName.replaceAll("#", String(option.param)) : "Không xác định",
              };
            }),
          };
        }),
      ),
    }));

    return Response.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("[GET GIFTCODE ERROR]", error);

    return Response.json(
      {
        success: false,
        message: "Lỗi server, vui lòng thử lại.",
      },
      { status: 500 },
    );
  }
}
