// 酒单首页（第 2 步：静态展示）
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

Page({
  data: {
    feature: null,   // 通栏大图款
    rows: []         // 其余列表行
  },

  onLoad() {
    this.setData({
      feature: ALL[0] || null,
      rows: ALL.slice(1)
    })
  }
})
