Page({
  data:{tea:false,missing:false},
  onLoad(){wx.hideShareMenu()},
  tea(){this.setData({tea:true})},
  fallback(){this.setData({missing:true})}
})
