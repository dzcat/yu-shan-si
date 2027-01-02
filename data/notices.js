// 公告 / 出摊消息（纯展示版）
// 注意：当前为示例数据（demo: true），用于原型展示；正式内容由运营方提供后替换。
// 字段说明：
//   kind: stall 出摊安排 / new 酒款上新 / note 其他消息
//   dateText: 列表与详情里显示的日期文字
//   whenText / whereText: 出摊安排的时间和地点（仅 stall 用）
//   productIds: 关联酒款（上新消息可带，点击进入详情页）

module.exports = [
  {
    id: 'stall-0102',
    kind: 'stall',
    title: '周五晚小广场出摊',
    dateText: '01.02',
    whenText: '周五 19:00 - 23:00',
    whereText: '宿舍区小广场',
    body: '本周末在宿舍区小广场出摊，现场调制，数量有限。想喝的朋友可以先看看酒单，提前在群里说一声。',
    demo: true
  },
  {
    id: 'new-0101',
    kind: 'new',
    title: '酒款上新｜落日公路',
    dateText: '01.01',
    productIds: ['sunset', 'mojito'],
    body: '西柚与青柠带出清亮的酸，红石榴糖浆添一点甜，最后留一丝辣椒辛香。\n这周把「落日公路」和「莫吉托」都备上了，欢迎来尝尝。',
    demo: true
  },
  {
    id: 'note-1228',
    kind: 'note',
    title: '温馨提示',
    dateText: '12.28',
    body: '未成年人禁止饮酒，请适量饮用。\n现场出摊时间可能会临时调整，以最新公告为准。',
    demo: true
  }
]
