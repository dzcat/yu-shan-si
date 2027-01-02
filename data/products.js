// 酒单数据（纯展示版）
// 来源：玉山肆开发交接包_v01 / 04_酒单数据 / products.draft-seed.json
//      展示标记（available/recommended）来自原型的 catalog.reference.json（演示数据）
// 说明：纯展示用；priceCents 全为 null（价格待定）；available/recommended 仅作分类展示，
//      不代表真实供应/新品状态，上线前需运营方确认。
// 图片：sunset 为整图；cocktails.jpg 是 4x4 概念拼图，用 index 定位切片。

module.exports = [
  {
    "id": "sunset",
    "nameZh": "落日公路",
    "nameEn": "Sunset Highway",
    "category": "signature",
    "baseSpirits": "龙舌兰 / 伏特加",
    "flavors": [
      "果香",
      "酸甜",
      "辛香"
    ],
    "short": "西柚的清酸里，留一点辛香。",
    "desc": "西柚与青柠带出清亮的酸，红石榴糖浆添上一点甜。末尾的辣椒辛香，让果味多了一层转折。",
    "abv": "18%–20%",
    "recipe": "龙舌兰 30ml、伏特加 20ml、西柚汁 30ml、红石榴糖浆 15ml、青柠汁 10ml、Tabasco 辣椒汁 3–5ml",
    "image": {
      "type": "full",
      "src": "/assets/sunset.jpg"
    },
    "sortOrder": 1,
    "priceCents": null,
    "available": true,
    "recommended": true,
    "newEnabled": false
  },
  {
    "id": "mojito",
    "nameZh": "莫吉托",
    "nameEn": "Mojito",
    "category": "classic",
    "baseSpirits": "朗姆",
    "flavors": [
      "清爽",
      "酸甜",
      "草本"
    ],
    "short": "薄荷、青柠与轻快的气泡。",
    "desc": "白朗姆打底，薄荷和青柠带来清新的香气。苏打气泡将酸甜轻轻托起。",
    "abv": "10%–12%",
    "recipe": "白朗姆 45ml、青柠汁 20ml、单糖浆 15ml、薄荷叶 6–8片、苏打水补满",
    "image": {
      "type": "sprite",
      "index": 0,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 2,
    "priceCents": null,
    "available": true,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "gintonic",
    "nameZh": "金汤力",
    "nameEn": "Gin & Tonic",
    "category": "classic",
    "baseSpirits": "金酒",
    "flavors": [
      "清爽",
      "苦香",
      "草本"
    ],
    "short": "杜松子与汤力水的清苦。",
    "desc": "金酒的植物香气与汤力水相遇，青柠添一抹清酸，入口带细密气泡。",
    "abv": "9%–11%",
    "recipe": "金酒 45ml、汤力水补满、青柠角",
    "image": {
      "type": "sprite",
      "index": 1,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 3,
    "priceCents": null,
    "available": true,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "mule",
    "nameZh": "莫斯科骡子",
    "nameEn": "Moscow Mule",
    "category": "classic",
    "baseSpirits": "伏特加",
    "flavors": [
      "辛香",
      "清爽",
      "酸甜"
    ],
    "short": "姜的微辛，青柠的清酸。",
    "desc": "伏特加衬起姜汁啤酒的辛香，青柠汁让风味更明亮。",
    "abv": "11%–13%",
    "recipe": "伏特加 45ml、青柠汁 15ml、姜汁啤酒补满",
    "image": {
      "type": "sprite",
      "index": 2,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 4,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "cuba",
    "nameZh": "自由古巴",
    "nameEn": "Cuba Libre",
    "category": "classic",
    "baseSpirits": "朗姆",
    "flavors": [
      "清爽",
      "酸甜"
    ],
    "short": "朗姆与可乐，添一点青柠。",
    "desc": "可乐的甜香和白朗姆交融，青柠汁收住甜度，保留清爽的气泡口感。",
    "abv": "10%–12%",
    "recipe": "白朗姆 45ml、青柠汁 15ml、可乐补满",
    "image": {
      "type": "sprite",
      "index": 3,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 5,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "colada",
    "nameZh": "椰林飘香",
    "nameEn": "Piña Colada",
    "category": "classic",
    "baseSpirits": "朗姆",
    "flavors": [
      "果香",
      "绵密",
      "甜润"
    ],
    "short": "菠萝的果香，椰奶的柔润。",
    "desc": "菠萝汁与椰奶包裹着朗姆酒香，口感绵密，果味柔和。",
    "abv": "10%–13%",
    "recipe": "白朗姆 45ml、菠萝汁 90ml、椰奶 30ml",
    "image": {
      "type": "sprite",
      "index": 4,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 6,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "xyz",
    "nameZh": "X.Y.Z",
    "nameEn": "X.Y.Z",
    "category": "classic",
    "baseSpirits": "朗姆",
    "flavors": [
      "酸甜",
      "柑橘"
    ],
    "short": "柠檬与橙香，简洁地相遇。",
    "desc": "白朗姆、君度和柠檬构成清晰的酸甜轮廓，糖浆让几种风味衔接起来。",
    "abv": "20%–25%",
    "recipe": "白朗姆 40ml、君度 20ml、柠檬汁 20ml、糖浆 15ml",
    "image": {
      "type": "sprite",
      "index": 5,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 7,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "sour",
    "nameZh": "威士忌酸",
    "nameEn": "Whiskey Sour",
    "category": "classic",
    "baseSpirits": "威士忌",
    "flavors": [
      "酸甜",
      "醇厚"
    ],
    "short": "波本的暖香，遇见柠檬的酸。",
    "desc": "波本的醇香与柠檬汁相互衬托，糖浆平衡酸度。可选蛋清，增加绵密泡沫。",
    "abv": "18%–22%",
    "recipe": "波本 45ml、柠檬汁 30ml、单糖浆 15ml；可选蛋清 15ml",
    "image": {
      "type": "sprite",
      "index": 6,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 8,
    "priceCents": null,
    "available": true,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "daiquiri",
    "nameZh": "大吉利",
    "nameEn": "Daiquiri",
    "category": "classic",
    "baseSpirits": "朗姆",
    "flavors": [
      "酸甜",
      "清爽"
    ],
    "short": "三种材料，干净的酸甜。",
    "desc": "白朗姆、青柠汁与糖浆，呈现简洁而鲜明的柑橘酸香。",
    "abv": "20%–22%",
    "recipe": "白朗姆 45ml、青柠汁 22.5ml、单糖浆 15ml",
    "image": {
      "type": "sprite",
      "index": 7,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 9,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "margarita",
    "nameZh": "玛格丽特",
    "nameEn": "Margarita",
    "category": "classic",
    "baseSpirits": "龙舌兰",
    "flavors": [
      "酸甜",
      "柑橘"
    ],
    "short": "青柠、橙香与一圈盐边。",
    "desc": "龙舌兰的香气与君度、青柠相接，杯口盐边让酸甜多一点层次。",
    "abv": "24%–26%",
    "recipe": "白龙舌兰 45ml、君度 20ml、青柠汁 22.5ml；杯口盐边",
    "image": {
      "type": "sprite",
      "index": 8,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 10,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "sunrise",
    "nameZh": "龙舌兰日出",
    "nameEn": "Tequila Sunrise",
    "category": "classic",
    "baseSpirits": "龙舌兰",
    "flavors": [
      "果香",
      "甜润",
      "柑橘"
    ],
    "short": "橙汁与石榴，铺开日出的颜色。",
    "desc": "橙汁的果香衬托龙舌兰，红石榴糖浆带来甜味和层次分明的色泽。",
    "abv": "12%–14%",
    "recipe": "白龙舌兰 45ml、橙汁 90ml、红石榴糖浆 15ml",
    "image": {
      "type": "sprite",
      "index": 9,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 11,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "old",
    "nameZh": "古典",
    "nameEn": "Old Fashioned",
    "category": "classic",
    "baseSpirits": "威士忌",
    "flavors": [
      "醇厚",
      "苦香"
    ],
    "short": "把波本的醇香留在杯中。",
    "desc": "少量糖与苦精托起波本的香气，风味集中，层次缓慢展开。",
    "abv": "28%–32%",
    "recipe": "波本 60ml、单糖浆 5ml、安哥斯图拉苦精 2滴",
    "image": {
      "type": "sprite",
      "index": 10,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 12,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "godfather",
    "nameZh": "教父",
    "nameEn": "Godfather",
    "category": "classic",
    "baseSpirits": "威士忌",
    "flavors": [
      "醇厚",
      "甜润",
      "辛香"
    ],
    "short": "杏仁甜香里，藏一缕肉桂。",
    "desc": "威士忌与杏仁利口酒相融，肉桂增添温暖的辛香。",
    "abv": "20%–25%",
    "recipe": "威士忌 45ml、杏仁利口酒、肉桂",
    "image": {
      "type": "sprite",
      "index": 11,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 13,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "martini",
    "nameZh": "干马天尼",
    "nameEn": "Dry Martini",
    "category": "classic",
    "baseSpirits": "金酒",
    "flavors": [
      "草本",
      "干爽"
    ],
    "short": "金酒与干味美思的简练表达。",
    "desc": "以金酒为主体，少量干味美思带出草本层次，口感干爽直接。",
    "abv": "32%–35%",
    "recipe": "金酒 60ml、干味美思 5ml",
    "image": {
      "type": "sprite",
      "index": 12,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 14,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "negroni",
    "nameZh": "尼格罗尼",
    "nameEn": "Negroni",
    "category": "classic",
    "baseSpirits": "金酒",
    "flavors": [
      "苦香",
      "醇厚",
      "草本"
    ],
    "short": "苦、甜与草本，彼此平衡。",
    "desc": "金酒、金巴利与红甜味美思等量相遇，苦味鲜明，也有绵长的甜香。",
    "abv": "26%–28%",
    "recipe": "金酒 30ml、金巴利 30ml、红甜味美思 30ml",
    "image": {
      "type": "sprite",
      "index": 13,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 15,
    "priceCents": null,
    "available": true,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "longisland",
    "nameZh": "长岛冰茶",
    "nameEn": "Long Island Iced Tea",
    "category": "classic",
    "baseSpirits": "混合基酒",
    "flavors": [
      "柑橘",
      "酸甜",
      "醇厚"
    ],
    "short": "几种基酒，藏进柠檬与可乐。",
    "desc": "多种基酒与君度相配，柠檬汁、糖浆和可乐构成酸甜的风味。",
    "abv": "26%–28%",
    "recipe": "金酒 15ml、伏特加 15ml、白朗姆 15ml、龙舌兰 15ml、君度 15ml、柠檬汁 25ml、糖浆 15ml、可乐补满",
    "image": {
      "type": "sprite",
      "index": 14,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 16,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  },
  {
    "id": "tomorrow",
    "nameZh": "明天见",
    "nameEn": "See You Tomorrow",
    "category": "classic",
    "baseSpirits": "混合基酒",
    "flavors": [
      "柑橘",
      "甜润",
      "草本"
    ],
    "short": "蓝橙、薄荷与多重酒香。",
    "desc": "多种基酒与蓝橙利口酒相配，雪碧带来气泡，薄荷添一抹清香。",
    "abv": "30%–35%",
    "recipe": "金酒 15ml、伏特加 15ml、白朗姆 15ml、白龙舌兰 15ml、威士忌 15ml、白兰地 15ml、蓝橙利口酒 15ml、雪碧适量、薄荷叶适量",
    "image": {
      "type": "sprite",
      "index": 15,
      "src": "/assets/cocktails.jpg"
    },
    "sortOrder": 17,
    "priceCents": null,
    "available": false,
    "recommended": false,
    "newEnabled": false
  }
]
