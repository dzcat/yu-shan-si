// 酒单首页
// 数据来源：data/products.js（纯展示，无价格/交易字段）
const products = require('../../data/products')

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
    tasteLine: item.flavors.join(' · '),
    pos: item.image.type === 'sprite' ? spritePos(item.image.index) : ''
  })
}

// 按 sortOrder 排好序（后续分类、详情都会复用这份数据）
const ALL = products
  .slice()
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map(decorate)

// 开场动画时长，与交接包 v19 原型一致
const INTRO_PLAY_MS = 1600
const INTRO_LEAVE_MS = 210

Page({
  data: {
    feature: null,       // 通栏大图款
    rows: [],            // 其余列表行
    introVisible: false, // 是否显示开场覆盖层
    introStage: 'playing' // playing 播放中 / leaving 淡出中
  },

  onLoad() {
    this.setData({
      feature: ALL[0] || null,
      rows: ALL.slice(1)
    })

    // 本次启动只播一次：标记记在 app.globalData
    const app = getApp()
    if (!app.globalData.introPlayed) {
      app.globalData.introPlayed = true
      this.setData({
        introVisible: true,
        introStage: 'playing'
      })
      this.startIntroTimer()
    }
  },

  // 播放 1.6 秒后开始淡出，210 毫秒后隐藏
  startIntroTimer() {
    this.introTimer = setTimeout(() => {
      this.introTimer = null
      this.setData({ introStage: 'leaving' })
      this.introCloseTimer = setTimeout(() => {
        this.introCloseTimer = null
        this.setData({ introVisible: false })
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

  // 点“进入”直接关闭，不等动画结束
  skipIntro() {
    this.clearIntroTimers()
    this.setData({ introVisible: false })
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
