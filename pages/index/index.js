// index.js
const app = getApp()

Page({
  data: {
    wording: 'girls'
  },

  onClick: function() {
    this.setData({
      wording: 'boy'
    })
  }
})