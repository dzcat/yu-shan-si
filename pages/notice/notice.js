// 公告页（纯展示版，按 v19 原型的出摊消息样式）
const notices = require('../../data/notices')
const products = require('../../data/products')

const KIND_LABEL = {
  stall: '出摊安排',
  new: '酒款上新',
  note: '其他消息',
  contact: '入群与联系'
}

// cocktails.jpg 是 4x4 拼图，按索引算出背景定位百分比
function spritePos(index) {
  const col = index % 4
  const row = Math.floor(index / 4)
  const step = 100 / 3
  return (col * step).toFixed(3) + '% ' + (row * step).toFixed(3) + '%'
}

function decorateProduct(p) {
  return Object.assign({}, p, {
    tasteShort: (p.flavors || []).slice(0, 2).join(' · '),
    pos: p.image.type === 'sprite' ? spritePos(p.image.index) : '',
    priceText: p.priceCents == null ? '价格待定' : '¥' + (p.priceCents / 100)
  })
}

const PRODUCT_MAP = {}
products.forEach((p) => { PRODUCT_MAP[p.id] = p })

Page({
  data: {
    list: [],
    detail: null,
    detailProducts: []
  },

  onLoad() {
    this.setData({
      list: notices.map((n) => Object.assign({}, n, {
        kindLabel: KIND_LABEL[n.kind] || '公告'
      }))
    })
  },

  // 点开一条公告
  openDetail(e) {
    const id = e.currentTarget.dataset.id
    const item = notices.find((n) => n.id === id)
    if (!item) return

    const detailProducts = (item.productIds || [])
      .map((pid) => PRODUCT_MAP[pid])
      .filter(Boolean)
      .map(decorateProduct)

    this.hideTabBar()
    this.setData({
      detail: Object.assign({}, item, {
        kindLabel: KIND_LABEL[item.kind] || '公告'
      }),
      detailProducts
    })
  },

  hideTabBar() {
    wx.hideTabBar({ animation: false, fail: () => {} })
  },

  showTabBar() {
    wx.showTabBar({ animation: false, fail: () => {} })
  },

  closeDetail() {
    this.setData({ detail: null, detailProducts: [] })
    this.showTabBar()
  },

  noop() {},

  // 公告里关联的酒款，点击进入详情
  goDrink(e) {
    const id = e.currentTarget.dataset.id
    if (!id) return
    this.closeDetail()
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onHide() {
    if (this.data.detail) {
      this.closeDetail()
    }
  }
})
