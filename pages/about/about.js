// 入肆页（纯展示版，按交接包 v19 原型复刻）
const notices = require('../../data/notices')
const contactInfo = require('../../data/contact')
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
    steps: [
      { no: '01', title: '看酒单', desc: '在酒单里看看经典与原创。' },
      { no: '02', title: '看风味', desc: '打开酒款详情，了解风味与配方。' },
      { no: '03', title: '来摊位', desc: '想喝哪杯，来摊位或回群里说一声。' }
    ],
    contact: null,
    notices: [],
    sheetOpen: false,
    sheetMode: '',
    noticeDetail: null,
    detailProducts: []
  },

  onLoad() {
    this.setData({
      contact: Object.assign({}, contactInfo, {
        kindLabel: KIND_LABEL.contact || '入群与联系'
      }),
      notices: notices.map((n) => Object.assign({}, n, {
        kindLabel: KIND_LABEL[n.kind] || '公告'
      }))
    })
  },

  hideTabBar() {
    wx.hideTabBar({ animation: false, fail: () => {} })
  },

  showTabBar() {
    wx.showTabBar({ animation: false, fail: () => {} })
  },

  // 入口 1：入群与联系店主
  openContact() {
    this.openSheet('contact')
  },

  // 入口 2：出摊消息
  openNotices() {
    this.openSheet('notices')
  },

  openSheet(mode) {
    this.hideTabBar()
    this.setData({
      sheetOpen: true,
      sheetMode: mode,
      noticeDetail: null,
      detailProducts: []
    })
  },

  openNoticeDetail(e) {
    const id = e.currentTarget.dataset.id
    const item = notices.find((n) => n.id === id)
    if (!item) return

    const detailProducts = (item.productIds || [])
      .map((pid) => PRODUCT_MAP[pid])
      .filter(Boolean)
      .map(decorateProduct)

    this.setData({
      sheetMode: 'noticeDetail',
      noticeDetail: Object.assign({}, item, {
        kindLabel: KIND_LABEL[item.kind] || '公告'
      }),
      detailProducts
    })
  },

  closeSheet() {
    this.setData({
      sheetOpen: false,
      sheetMode: '',
      noticeDetail: null,
      detailProducts: []
    })
    this.showTabBar()
  },

  noop() {},

  goDrink(e) {
    const id = e.currentTarget.dataset.id
    if (!id) return
    this.closeSheet()
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onHide() {
    if (this.data.sheetOpen) {
      this.closeSheet()
    }
  }
})
