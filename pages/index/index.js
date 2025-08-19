// index.js
Page({
  data: {
    prompt: '',
    imageUrl: '',
    loading: false,
    errorMsg: ''
  },

  onPromptInput(e) {
    this.setData({
      prompt: e.detail.value,
      errorMsg: ''
    })
  },

  async onGenerate() {
    if (!this.data.prompt || this.data.loading) return
    this.setData({ loading: true, errorMsg: '' })

    try {
      // TODO: 替换为实际的 Coze 生成图片接口
      // 占位：模拟网络请求
      const imageUrl = await this.mockGenerateImage(this.data.prompt)
      this.setData({ imageUrl })
    } catch (err) {
      const message = (err && err.message) || '生成失败，请稍后重试'
      this.setData({ errorMsg: message })
    } finally {
      this.setData({ loading: false })
    }
  },

  mockGenerateImage(prompt) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 返回本地示例图片，待接入 Coze 后替换为真实 URL
        resolve('../../img/test.png')
      }, 800)
    })
  }
})