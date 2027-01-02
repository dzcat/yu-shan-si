// 酒款详情（纯展示版，按交接包 v19 原型复刻）
const products = require('../../data/products')

// cocktails.jpg 是 4x4 拼图，按索引算出背景定位百分比
function spritePos(index) {
  const col = index % 4
  const row = Math.floor(index / 4)
  const step = 100 / 3
  return (col * step).toFixed(3) + '% ' + (row * step).toFixed(3) + '%'
}

// 按 sortOrder 排好序，NO. 编号按这个顺序取
const ALL = products
  .slice()
  .sort((a, b) => a.sortOrder - b.sortOrder)

Page({
  data: {
    product: null,
    notFound: false,
    showRecipe: false
  },

  onLoad(options) {
    const id = options && options.id
    const index = ALL.findIndex((p) => p.id === id)

    if (index === -1) {
      this.setData({ product: null, notFound: true, showRecipe: false })
      return
    }

    const p = ALL[index]
    this.setData({
      showRecipe: false,
      product: Object.assign({}, p, {
        no: String(index + 1).padStart(2, '0'),
        categoryLabel: p.category === 'signature' ? '原创特调' : '经典鸡尾酒',
        flavorLine: (p.flavors || []).join(' ／ '),
        pos: p.image.type === 'sprite' ? spritePos(p.image.index) : '',
        priceText: p.priceCents == null ? '价格待定' : '¥' + (p.priceCents / 100)
      })
    })
  },

  // 展开/收起配方
  toggleRecipe() {
    this.setData({ showRecipe: !this.data.showRecipe })
  },

  // 返回酒单
  goBack() {
    const pages = getCurrentPages()
    if (pages.length > 1) {
      wx.navigateBack({ delta: 1 })
    } else {
      wx.reLaunch({ url: '/pages/menu/menu' })
    }
  }
})
