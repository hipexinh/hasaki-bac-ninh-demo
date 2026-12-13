import type { ShopData } from './commerce';

export const storefrontCatalog: Pick<ShopData, 'groups' | 'brands' | 'products' | 'skus' | 'combos' | 'coupons' | 'activities'> = {
  "groups": [
    {
      "id": "srm",
      "name": "Sữa Rửa Mặt",
      "active": true,
      "asset": "face"
    },
    {
      "id": "taytrang",
      "name": "Tẩy Trang",
      "active": true,
      "asset": "face"
    },
    {
      "id": "bongtaytrang",
      "name": "Bông Tẩy Trang",
      "active": true,
      "asset": "face"
    },
    {
      "id": "tonner",
      "name": "toner",
      "active": true,
      "asset": "face"
    },
    {
      "id": "kcn",
      "name": "Kem Chống Nắng",
      "active": true,
      "asset": "face"
    }
  ],
  "brands": [
    {
      "id": "cerave",
      "name": "Cerave",
      "active": true
    },
    {
      "id": "bioderma",
      "name": "Bioderma",
      "active": true
    },
    {
      "id": "silcot",
      "name": "SILCOT",
      "active": true
    },
    {
      "id": "simple",
      "name": "Simple",
      "active": true
    },
    {
      "id": "larocheposay",
      "name": "La Roche-Posay",
      "active": true
    },
    {
      "id": "lorealparis",
      "name": "L'OREAL PARIS",
      "active": true
    },
    {
      "id": "toner",
      "name": "Dear Klairs",
      "active": true
    },
    {
      "id": "hadalabo",
      "name": "Hada Labo",
      "active": true
    },
    {
      "id": "olay",
      "name": "Olay",
      "active": true
    }
  ],
  "products": [
    {
      "id": "cerave1",
      "name": "Sữa Rửa Mặt CeraVe Cho Da Thường Đến Khô",
      "brand": "Cerave",
      "brandId": "cerave",
      "size": "1",
      "description": "Sữa Rửa Mặt Cerave Sạch Sâu Cho Da Thường Đến Da Dầu \nSữa Rửa Mặt Cerave Foaming Cleanser kết cấu dạng gel tạo bọt rất lý tưởng để loại bỏ dầu thừa, bụi bẩn và lớp trang điểm với công thức nhẹ nhàng, không phá vỡ hàng rào bảo vệ tự nhiên của da và chứa các thành phần giúp duy trì độ ẩm cân bằng da. Cerave Foaming Cleanser chứa Ceramides, Axit Hyaluronic và Niacinamide giúp duy trì hàng rào bảo vệ da, khóa ẩm và làm dịu làn da của bạn.",
      "category": "srm",
      "concerns": [
        "Phục hồi",
        "Bảo vệ da",
        "Làm dịu"
      ],
      "skinTypes": [
        "dry"
      ],
      "active": true,
      "formerPrice": 340000,
      "price": 309000,
      "stock": 27,
      "createdAt": 1797168612509
    },
    {
      "id": "cerave4",
      "name": "Sữa rửa mặt CERAVE Foaming Cleanser giúp làm sạch da, dành cho da dầu",
      "brand": "Cerave",
      "brandId": "cerave",
      "size": "2",
      "description": "Sữa rửa mặt giúp làm sạch sâu dịu nhẹ, dành cho da dầu",
      "category": "srm",
      "concerns": [
        "Kiềm dầu",
        "Cấp ẩm",
        "Làm dịu",
        "Phục hồi"
      ],
      "skinTypes": [
        "combination"
      ],
      "active": true,
      "formerPrice": 490000,
      "price": 279000,
      "stock": 39,
      "createdAt": 1797169057451
    },
    {
      "id": "srm01",
      "name": "Gel Rửa Mặt La Roche-Posay Effaclar Purifying Foaming Gel Dành Cho Da Dầu, Nhạy Cảm 400ml SRM029",
      "brand": "La Roche-Posay",
      "brandId": "larocheposay",
      "size": "1",
      "description": "Gel rửa mặt La Roche-Posay Effaclar Purifying Foaming Gel (Dung tích đại 400ml) là dòng sản phẩm làm sạch da kinh điển, luôn nằm trong danh sách khuyên dùng hàng đầu của các bác sĩ da liễu trên toàn thế giới. Được thiết kế chuyên biệt cho làn da dầu, da hỗn hợp thiên dầu và đặc biệt là da dầu siêu nhạy cảm mỏng yếu, sản phẩm sở hữu công thức làm sạch tối giản nhưng cực kỳ hiệu quả. Gel nhẹ nhàng cuốn trôi các tạp chất, khói bụi ô nhiễm và lượng bã nhờn dư thừa bít tắc trong lỗ chân lông, trả lại bề mặt da thông thoáng, khô mịn mà vẫn bảo vệ vẹn toàn màng ẩm tự nhiên của da.",
      "category": "srm",
      "concerns": [
        "Kiềm dầu",
        "Làm dịu",
        "Phục hồi"
      ],
      "skinTypes": [
        "oily"
      ],
      "active": true,
      "formerPrice": 655000,
      "price": 599000,
      "stock": 29,
      "createdAt": 1797169352513
    },
    {
      "id": "ntt01",
      "name": "Nước Tẩy Trang La Roche-Posay Micellar Water Ultra Sensitive Skin Dành Cho Da Nhạy Cảm 400ml",
      "brand": "La Roche-Posay",
      "brandId": "larocheposay",
      "size": "1",
      "description": "Nước tẩy trang La Roche-Posay Micellar Water Ultra Sensitive Skin (Dung tích đại 400ml) là dòng sản phẩm làm sạch sâu chuyên biệt dành riêng cho làn da siêu nhạy cảm và dễ kích ứng, đến từ thương hiệu dược mỹ phẩm La Roche-Posay hàng đầu nước Pháp. Được ứng dụng công nghệ cải tiến Glyco Micellar, sản phẩm mang lại hiệu quả làm sạch vượt trội, loại bỏ hoàn toàn lớp trang điểm, bụi mịn PM2.5 và bã nhờn dư thừa mà vẫn giữ trọn vẹn lớp màng ẩm tự nhiên của da. Với dung tích lớn 400ml siêu tiết kiệm, đây là giải pháp làm sạch an toàn tuyệt đối giúp làn da nhạy cảm luôn mềm mại, thoáng sạch và dịu mát mỗi ngày.",
      "category": "taytrang",
      "concerns": [
        "Kiềm dầu",
        "Làm dịu",
        "Bảo vệ da"
      ],
      "skinTypes": [
        "oily"
      ],
      "active": true,
      "formerPrice": 560000,
      "price": 499000,
      "stock": 29,
      "createdAt": 1797169679320
    },
    {
      "id": "btt01",
      "name": "Bông Tẩy Trang Silcot 82 Miếng",
      "brand": "SILCOT",
      "brandId": "silcot",
      "size": "1",
      "description": "Bông tẩy trang Silcot Velvety Touch Cotton với màng cotton mềm mịn giúp loại bỏ sạch tạp chất và cặn trang điểm trên da và tiết kiệm dung dịch tẩy trang.\n\nKhông xơ bông bám lại trên da. Thích hợp dùng trong quy trình chăm sóc da cơ bản",
      "category": "bongtaytrang",
      "concerns": [
        "Bảo vệ da"
      ],
      "skinTypes": [
        "oily",
        "combination",
        "dry"
      ],
      "active": true,
      "formerPrice": 59000,
      "price": 44000,
      "stock": 39,
      "createdAt": 1797169809121
    },
    {
      "id": "ntt02",
      "name": "Nước tẩy trang Loreal làm sạch sâu cho da khô",
      "brand": "L'OREAL PARIS",
      "brandId": "lorealparis",
      "size": "1",
      "description": "Tẩy trang Loreal ứng dụng công nghệ Micellar, hỗ trợ làm sạch sâu nhưng vẫn giữ được độ ẩm tự nhiên của làn da, dịu nhẹ, không chứa cồn, paraben",
      "category": "taytrang",
      "concerns": [
        "Cấp ẩm",
        "Làm dịu",
        "Bảo vệ da"
      ],
      "skinTypes": [
        "dry"
      ],
      "active": true,
      "formerPrice": 265000,
      "price": 209000,
      "stock": 19,
      "createdAt": 1797172426107
    },
    {
      "id": "ntt03",
      "name": "Nước Tẩy Trang Bioderma Sebium H2O (Xanh)",
      "brand": "Bioderma",
      "brandId": "bioderma",
      "size": "1",
      "description": "Bioderma là thương hiệu dược mỹ phẩm nổi tiếng đến từ nước Pháp. Hãng luôn luôn cố gắng tìm ra những giải pháp làm đẹp hoàn hảo cho làn da. Nước tẩy trang Bioderma Sebium H2O (Xanh) dành cho da nhờn và da hỗn hợp luôn được các chị em săn đón",
      "category": "taytrang",
      "concerns": [
        "Làm dịu",
        "Đều màu",
        "Phục hồi"
      ],
      "skinTypes": [
        "combination"
      ],
      "active": true,
      "formerPrice": 168000,
      "price": 140000,
      "stock": 26,
      "createdAt": 1797172574928
    },
    {
      "id": "ntt07",
      "name": "Nước Tẩy Trang Simple 400Ml",
      "brand": "Simple",
      "brandId": "simple",
      "size": "1",
      "description": "Nước Tẩy Trang Simple Cấp Ẩm Nhẹ Nhàng Làm Sạch Trang Điểm Micellar Cleansing Water 400Ml Nước tẩy trang cấp ẩm , làm sạch nhẹ nhàng đến từ thương hiệu Simple chứa Vitamin B3, Vitamin C và nước cất 3 lần tinh khiết giúp nhẹ nhàng tẩy sạch lớp trang điểm, kem chống nắng và bụi bẩn trên da hiệu quả. Đồng thời nước tẩy trang Simple Micellar Cleasing Water còn giúp cung cấp thêm dưỡng chất cần thiết cho làn da thêm ẩm mượt, mịn màng và rạng rỡ Sản phẩm không chứa: 2000 hóa chất gây hại cho da, hương liệu nhân tạo, phẩm màu nhân tạo, cồn, dầu khoáng hạn chế làm da khô - căng rát hay kích ứng",
      "category": "taytrang",
      "concerns": [
        "Làm dịu",
        "Đều màu",
        "Bảo vệ da"
      ],
      "skinTypes": [
        "oily",
        "dry",
        "combination"
      ],
      "active": true,
      "formerPrice": 195000,
      "price": 156000,
      "stock": 23,
      "createdAt": 1797172686626
    },
    {
      "id": "ntt08",
      "name": "Nước Tẩy Trang H2O Dành Cho Da Nhạy Cảm Sensibio Bioderma",
      "brand": "Bioderma",
      "brandId": "bioderma",
      "size": "1",
      "description": "\nNước Tẩy Trang Dịu Nhẹ Bioderma Sensibio H2O Micellar Water makeup Remover Cho Da Nhạy Cảm",
      "category": "taytrang",
      "concerns": [
        "Kiềm dầu",
        "Làm dịu",
        "Đều màu"
      ],
      "skinTypes": [
        "oily",
        "combination"
      ],
      "active": true,
      "formerPrice": 445000,
      "price": 245000,
      "stock": 35,
      "createdAt": 1797172933760
    },
    {
      "id": "ntt13",
      "name": "Nước Tẩy Trang 3 In 1 Micellar Làm Sạch Sâu L'Oréal Paris 400Ml",
      "brand": "L'OREAL PARIS",
      "brandId": "lorealparis",
      "size": "1",
      "description": "Nước Tẩy Trang 3 In 1 Micellar Làm Sạch Sâu L'Oréal Paris 400Ml",
      "category": "taytrang",
      "concerns": [
        "Làm dịu",
        "Đều màu",
        "Phục hồi"
      ],
      "skinTypes": [
        "combination",
        "oily"
      ],
      "active": true,
      "formerPrice": 289000,
      "price": 223000,
      "stock": 15,
      "createdAt": 1797173297510
    },
    {
      "id": "toner",
      "name": "Nước Hoa Hồng Không Mùi Dưỡng Ẩm Và Làm Mềm Da Dear Klairs Supple Preparation Unscented Toner 180Ml",
      "brand": "Dear Klairs",
      "brandId": "toner",
      "size": "1",
      "description": "Nước Hoa Hồng Không Mùi Dưỡng Ẩm Và Làm Mềm Da Dear Klairs Supple Preparation Unscented Toner 180Ml",
      "category": "tonner",
      "concerns": [
        "Làm dịu",
        "Đều màu"
      ],
      "skinTypes": [
        "oily",
        "combination",
        "dry"
      ],
      "active": true,
      "formerPrice": 435000,
      "price": 248998,
      "stock": 34,
      "createdAt": 1797173868899
    },
    {
      "id": "toner1",
      "name": "Nước Cân Bằng Giàu Khoáng Dành Cho Da Dầu Mụn La Roche-Posay Effaclar Astringent Lotion 200ml",
      "brand": "La Roche-Posay",
      "brandId": "larocheposay",
      "size": "1",
      "description": "Nước Cân Bằng Giàu Khoáng Dành Cho Da Dầu Mụn La Roche-Posay Effaclar Astringent Lotion 200ml",
      "category": "tonner",
      "concerns": [
        "Đều màu",
        "Làm dịu"
      ],
      "skinTypes": [
        "oily"
      ],
      "active": true,
      "formerPrice": 498000,
      "price": 455000,
      "stock": 24,
      "createdAt": 1797173984396
    },
    {
      "id": "toner3",
      "name": "Dung Dịch Dưỡng Giúp Hỗ Trợ Sáng Da Hada Labo Perfect White Tranexamic Acid Lotion",
      "brand": "Hada Labo",
      "brandId": "hadalabo",
      "size": "1",
      "description": "Dung Dịch Dưỡng Giúp Hỗ Trợ Sáng Da Hada Labo Perfect White Tranexamic Acid Lotion",
      "category": "tonner",
      "concerns": [],
      "skinTypes": [
        "combination",
        "dry",
        "oily"
      ],
      "active": true,
      "formerPrice": 99000,
      "price": 58000,
      "stock": 33,
      "createdAt": 1797174144910
    },
    {
      "id": "kcn",
      "name": "Kem Dưỡng Sáng Da Chống Nắng Olay Spf50+",
      "brand": "Olay",
      "brandId": "olay",
      "size": "1",
      "description": "Kem Dưỡng Sáng Da Chống Nắng Olay Spf50+",
      "category": "kcn",
      "concerns": [
        "Làm dịu",
        "Bảo vệ da",
        "Phục hồi"
      ],
      "skinTypes": [
        "combination",
        "dry",
        "oily"
      ],
      "active": true,
      "formerPrice": 981000,
      "price": 795000,
      "stock": 122,
      "createdAt": 1797174337022
    }
  ],
  "skus": [
    {
      "id": "cerave2",
      "productId": "cerave1",
      "name": "Sữa Rửa Mặt CeraVe Cho Da Thường Đến Khô 235ml",
      "price": 309000,
      "stock": 12,
      "active": true
    },
    {
      "id": "cerave3",
      "productId": "cerave1",
      "name": "Sữa Rửa Mặt CeraVe Cho Da Thường Đến Khô 472ml",
      "price": 329000,
      "stock": 15,
      "active": true
    },
    {
      "id": "cerave5",
      "productId": "cerave4",
      "name": "Sữa Rửa Mặt CeraVe Cho Da Thường Đến Da Dầu 236ml",
      "price": 279000,
      "stock": 22,
      "active": true
    },
    {
      "id": "cerave6",
      "productId": "cerave4",
      "name": "Sữa Rửa Mặt CeraVe Cho Da Thường Đến Da Dầu 472ml",
      "price": 309003,
      "stock": 17,
      "active": true
    },
    {
      "id": "srm01",
      "productId": "srm01",
      "name": "Gel Rửa Mặt La Roche-Posay Dành Cho Da Dầu, Nhạy Cảm 400 ml",
      "price": 599000,
      "stock": 29,
      "active": true
    },
    {
      "id": "ntt01",
      "productId": "ntt01",
      "name": "Nước Tẩy Trang La Roche-Posay Micellar Water Ultra Sensitive",
      "price": 499000,
      "stock": 29,
      "active": true
    },
    {
      "id": "btt01",
      "productId": "btt01",
      "name": "Bông Tẩy Trang Silcot 82 Miếng",
      "price": 44000,
      "stock": 39,
      "active": true
    },
    {
      "id": "ntt02",
      "productId": "ntt02",
      "name": "Nước Tẩy Trang Dưỡng Ẩm Cho Da Thường, Khô L'Oreal Paris",
      "price": 209000,
      "stock": 19,
      "active": true
    },
    {
      "id": "ntt05",
      "productId": "ntt03",
      "name": "Nước Tẩy Trang Bioderma Sebium H2O (Xanh)",
      "price": 140000,
      "stock": 26,
      "active": true
    },
    {
      "id": "ntt08",
      "productId": "ntt07",
      "name": "Nước Tẩy Trang Simple 400Ml",
      "price": 156000,
      "stock": 23,
      "active": true
    },
    {
      "id": "ntt12",
      "productId": "ntt08",
      "name": "Nước Tẩy Trang H2O Dành Cho Da Nhạy Cảm  Bioderma 100ml",
      "price": 245000,
      "stock": 12,
      "active": true
    },
    {
      "id": "ntt11",
      "productId": "ntt08",
      "name": "Nước Tẩy Trang H2O Dành Cho Da Nhạy Cảm Sensibio Bioderma 25",
      "price": 429006,
      "stock": 23,
      "active": true
    },
    {
      "id": "ntt14",
      "productId": "ntt13",
      "name": "Nước Tẩy Trang 3 In 1 Micellar Làm Sạch Sâu L'Oréal Paris 40",
      "price": 223000,
      "stock": 15,
      "active": true
    },
    {
      "id": "toner1",
      "productId": "toner",
      "name": "Nước Hoa Hồng Không Mùi Dưỡng Ẩm Và Làm Mềm Da Dear Klairs S",
      "price": 248998,
      "stock": 34,
      "active": true
    },
    {
      "id": "toner2",
      "productId": "toner1",
      "name": "Nước Cân Bằng Giàu Khoáng Dành Cho Da Dầu Mụn La Roche-Posay",
      "price": 455000,
      "stock": 24,
      "active": true
    },
    {
      "id": "toner4",
      "productId": "toner3",
      "name": "Dung Dịch Dưỡng Giúp Hỗ Trợ Sáng Da Hada Labo Perfect White ",
      "price": 58000,
      "stock": 33,
      "active": true
    },
    {
      "id": "kcn1",
      "productId": "kcn",
      "name": "Kem Dưỡng Sáng Da Chống Nắng Olay Spf50+",
      "price": 795000,
      "stock": 122,
      "active": true
    }
  ],
  "combos": [
    {
      "id": "cleansing",
      "name": "Sạch Kiềm Dầu",
      "percent": 15,
      "active": true,
      "pools": [
        [
          "ntt01",
          "ntt13",
          "ntt02",
          "ntt03",
          "ntt07"
        ],
        [
          "btt01"
        ],
        [
          "srm01",
          "cerave1",
          "cerave4"
        ]
      ]
    },
    {
      "id": "daytime",
      "name": "Combo Làm Sạch Cân Bằng",
      "percent": 18,
      "active": true,
      "pools": [
        [
          "cerave4",
          "cerave1",
          "ntt01",
          "srm01"
        ],
        [
          "toner",
          "toner3",
          "toner1"
        ],
        [
          "kcn"
        ]
      ]
    },
    {
      "id": "evening",
      "name": "Combo Dưỡng Ẩm Làm Sạch",
      "percent": 16,
      "active": true,
      "pools": [
        [
          "ntt07",
          "ntt03",
          "ntt13",
          "ntt08",
          "ntt02"
        ],
        [
          "toner3",
          "toner",
          "toner1"
        ],
        [
          "kcn"
        ]
      ]
    }
  ],
  "coupons": [
    {
      "code": "BACNINH10",
      "percent": 10,
      "minimum": 250000,
      "active": true,
      "expiresAt": null
    },
    {
      "code": "DEAL12",
      "percent": 12,
      "minimum": 350000,
      "active": true,
      "expiresAt": null
    }
  ],
  "activities": []
};
