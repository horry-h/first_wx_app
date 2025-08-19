// index.js
Page({
  data: {
    localImage: ''
  },

  onChooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        if (res.tempFiles && res.tempFiles.length > 0) {
          this.setData({ localImage: res.tempFiles[0].tempFilePath })
        }
      }
    })
  },

  goToAIGen() {
    wx.navigateTo({ url: '/pages/ai_img_gen/ai_img_gen' })
  }
})