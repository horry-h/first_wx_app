// pages/ai_img_gen/ai_img_gen.js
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
      // TODO: 替换为实际 Coze 图片生成接口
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
        resolve('../../img/test.png')
      }, 800)
    })
  }
})

