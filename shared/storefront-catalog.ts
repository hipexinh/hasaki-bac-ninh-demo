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
          "ntt01"
        ],
        [
          "btt01"
        ],
        [
          "srm01"
        ]
      ]
    },
    {
      "id": "daytime",
      "name": "Combo Làm Sạch Cân Bằng",
      "percent": 18,
      "active": true,
      "pools": [
        [],
        [],
        []
      ]
    },
    {
      "id": "evening",
      "name": "Combo Dưỡng Ẩm Làm Sạch",
      "percent": 16,
      "active": true,
      "pools": [
        [],
        [],
        []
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
