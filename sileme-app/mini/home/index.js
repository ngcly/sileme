import { guide } from '@/lib/business'
import { dateKey } from '@/services/local'

Page({
  data:{tasks:[],done:false,note:'',help:false,resumes:0,probe:false,report:'',tests:[]},
  onHide(){this.hiddenAt=Date.now()},
  inspect(){
    if(this.data.probe){this.setData({probe:false});return}
    let screen='无法读取窗口大小'
    let storage='存储未通过'
    try{
      const size=wx.getWindowInfo()
      screen=size.windowWidth+' × '+size.windowHeight
    }catch{screen='窗口信息不可用'}
    try{
      const stamp=String(Date.now())
      wx.setStorageSync('selftest',stamp)
      if(wx.getStorageSync('selftest')===stamp)storage='本机读写正常'
      wx.removeStorageSync('selftest')
    }catch{storage='无法读写，请勿依赖本机保存'}
    this.setData({probe:true,report:screen+' · '+storage})
  },
  tested(e){this.setData({tests:e.detail.value})},
  onShow(){
    wx.hideShareMenu()
    if(this.hiddenAt){
      this.setData({resumes:this.data.resumes+1})
      this.hiddenAt=0
    }
    try{
      const marked=wx.getStorageSync('tasks')
      this.setData({tasks:guide.map(({text},i)=>({text,checked:Array.isArray(marked)&&marked.includes(String(i))})),
        done:wx.getStorageSync('day')===dateKey(),note:''})
    }catch{
      this.setData({tasks:guide.map(({text})=>({text,checked:false})),note:'无法读取本机进度'})
    }
  },
  save(key,value){
    try{wx.setStorageSync(key,value);this.onShow()}
    catch{this.onShow();this.setData({note:'未能保存，请检查存储空间'})}
  },
  safe(){this.save('day',dateKey())},
  check(e){this.save('tasks',e.detail.value)},
  invitation(){this.setData({help:!this.data.help})},
  open(e){
    wx.navigateTo({url:'/'+e.currentTarget.dataset.page+'/index',fail:()=>this.setData({note:'分包未加载，请用局域网网页版'})})
  }
})
