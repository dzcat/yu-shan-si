// 酒单首页（纯展示版，按交接包 v19 原型复刻）
// 数据来源：data/products.js
const products = require('../../data/products')
const notices = require('../../data/notices')

const TABS = [
  { key: 'today', label: '今日可点' },
  { key: 'new', label: '新品' },
  { key: 'all', label: '全部酒单' }
]

const TYPES = [
  { key: 'all', label: '全部类型' },
  { key: 'signature', label: '原创特调' },
  { key: 'classic', label: '经典鸡尾酒' }
]

const FLAVORS = ['全部', '清爽', '酸甜', '果香', '苦香', '醇厚', '辛香', '草本', '绵密']

const TYPE_LABEL = { classic: '经典鸡尾酒', signature: '原创特调' }
const KIND_LABEL = { stall: '出摊安排', new: '酒款上新', note: '其他消息', contact: '入群与联系' }

// cocktails.jpg 是 4x4 拼图，按索引算出背景定位百分比
function spritePos(index) {
  const col = index % 4
  const row = Math.floor(index / 4)
  const step = 100 / 3
  return (col * step).toFixed(3) + '% ' + (row * step).toFixed(3) + '%'
}

// 给每款酒补上展示用字段
function decorate(item) {
  return Object.assign({}, item, {
    tasteShort: (item.flavors || []).slice(0, 2).join(' · '),
    pos: item.image.type === 'sprite' ? spritePos(item.image.index) : '',
    priceText: item.priceCents == null ? '价格待定' : '¥' + (item.priceCents / 100)
  })
}

// 按 sortOrder 排好序
const ALL = products
  .slice()
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map(decorate)

// 原型排序：今日可点优先 → 新品 → 推荐 → 原始顺序
function sortByDisplay(list) {
  return list.slice().sort((a, b) => (
    (Number(b.available) - Number(a.available)) ||
    (Number(b.newEnabled) - Number(a.newEnabled)) ||
    (Number(b.recommended) - Number(a.recommended)) ||
    (a.sortOrder - b.sortOrder)
  ))
}

// 开场动画时长，与交接包 v19 原型一致
const INTRO_PLAY_MS = 1600
const INTRO_LEAVE_MS = 210

Page({
  data: {
    tabs: TABS,
    currentTab: 'today',
    typeOptions: TYPES,
    flavorOptions: FLAVORS,
    list: [],
    hasFilter: false,
    activeText: '',
    emptyTitle: '',
    footerText: '',
    notice: null,

    // 筛选 / 风味弹层
    sheetOpen: false,
    sheetMode: 'filter',
    draftQuery: '',
    draftType: 'all',
    draftFlavor: '全部',

    // 开场动画
    introVisible: false,
    introStage: 'playing'
  },

  onLoad() {
    this.filters = { type: 'all', flavor: '全部', query: '' }
    this.refreshList()

    const first = notices.length > 0 ? notices[0] : null
    this.setData({
      notice: first
        ? { title: first.title, kindLabel: KIND_LABEL[first.kind] || '公告' }
        : null
    })

    // 开场动画：本次启动只播一次
    const app = getApp()
    if (!app.globalData.introPlayed) {
      app.globalData.introPlayed = true
      this.setData({
        introVisible: true,
        introStage: 'playing'
      })
      this.hideTabBar()
      this.startIntroTimer()
    }
  },

  onShow() {
    // 开场覆盖层盖不住原生 tabBar，播放期间把它藏起来
    if (this.data.introVisible) {
      this.hideTabBar()
    } else {
      this.showTabBar()
    }
  },

  hideTabBar() {
    wx.hideTabBar({ animation: false, fail: () => {} })
  },

  showTabBar() {
    wx.showTabBar({ animation: false, fail: () => {} })
  },

  // 出摊消息入口：切到公告 tab
  goNotice() {
    wx.switchTab({ url: '/pages/notice/notice' })
  },

  // ---------- 列表刷新 ----------
  refreshList() {
    const tab = this.data.currentTab
    const f = this.filters
    const q = (f.query || '').trim().toLowerCase()

    const shown = ALL.filter((d) => {
      if (tab === 'today' && !d.available) return false
      if (tab === 'new' && !d.newEnabled) return false
      if (f.type !== 'all' && d.category !== f.type) return false
      if (f.flavor !== '全部' && (d.flavors || []).indexOf(f.flavor) === -1) return false
      if (q) {
        const text = [d.nameZh, d.nameEn, d.baseSpirits, d.recipe]
          .concat(d.flavors || [])
          .join(' ')
          .toLowerCase()
        if (text.indexOf(q) === -1) return false
      }
      return true
    })

    const list = sortByDisplay(shown)
    const active = []
    if (f.type !== 'all') active.push(TYPE_LABEL[f.type])
    if (f.query) active.push(f.query)
    if (f.flavor !== '全部') active.push(f.flavor)
    const hasFilter = active.length > 0

    this.setData({
      list,
      hasFilter,
      activeText: hasFilter ? active.join(' · ') + ' / ' + list.length + ' 款' : '',
      emptyTitle: tab === 'new' && !hasFilter ? '暂时没有新品' : '暂时没有匹配的酒款',
      footerText: tab === 'today' ? '这里只显示当前可点的酒款。' : '供应与价格，以店主确认为准。'
    })
  },

  onTab(e) {
    const key = e.currentTarget.dataset.key
    if (key === this.data.currentTab) return
    this.setData({ currentTab: key })
    this.refreshList()
  },

  // 点击酒款卡片，带 id 跳到详情页
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    if (!id) return
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  // ---------- 筛选 / 风味弹层 ----------
  openSheet(e) {
    const mode = e.currentTarget.dataset.mode || 'filter'
    const f = this.filters
    this.setData({
      sheetOpen: true,
      sheetMode: mode,
      draftQuery: f.query,
      draftType: f.type,
      draftFlavor: f.flavor
    })
  },

  closeSheet() {
    this.setData({ sheetOpen: false })
  },

  noop() {},

  onQueryInput(e) {
    this.setData({ draftQuery: e.detail.value })
  },

  chooseDraftType(e) {
    this.setData({ draftType: e.currentTarget.dataset.key })
  },

  chooseDraftFlavor(e) {
    this.setData({ draftFlavor: e.currentTarget.dataset.key })
  },

  resetDraft() {
    this.setData({ draftQuery: '', draftType: 'all', draftFlavor: '全部' })
  },

  applySheet() {
    this.filters = {
      type: this.data.draftType,
      flavor: this.data.draftFlavor,
      query: this.data.draftQuery
    }
    this.setData({ sheetOpen: false })
    this.refreshList()
  },

  clearFilter() {
    this.filters = { type: 'all', flavor: '全部', query: '' }
    this.refreshList()
  },

  browseToday() {
    this.filters = { type: 'all', flavor: '全部', query: '' }
    this.setData({ currentTab: 'today' })
    this.refreshList()
  },

  // ---------- 开场动画 ----------
  startIntroTimer() {
    this.introTimer = setTimeout(() => {
      this.introTimer = null
      this.setData({ introStage: 'leaving' })
      this.introCloseTimer = setTimeout(() => {
        this.introCloseTimer = null
        this.setData({ introVisible: false })
        this.showTabBar()
      }, INTRO_LEAVE_MS)
    }, INTRO_PLAY_MS)
  },

  clearIntroTimers() {
    if (this.introTimer) {
      clearTimeout(this.introTimer)
      this.introTimer = null
    }
    if (this.introCloseTimer) {
      clearTimeout(this.introCloseTimer)
      this.introCloseTimer = null
    }
  },

  skipIntro() {
    this.clearIntroTimers()
    this.setData({ introVisible: false })
    this.showTabBar()
  },

  onHide() {
    if (this.data.introVisible) {
      this.skipIntro()
    } else {
      this.clearIntroTimers()
    }
  },

  onUnload() {
    this.clearIntroTimers()
  }
})
