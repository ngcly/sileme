import type { Source } from '@/services/guide'
import type { Kind } from '@/components/ContentMark'
export interface Article { ref?:Source; id:string; kind:Kind; tag:string; title:string; content:string }
export const articles:Article[]=[
  {id:'album',kind:'practical',tag:'家庭记忆',title:'怎么把一张老照片讲活？',content:'把照片背面也拍下来，记下时间、地点和在场的人。可以问家人，那天谁讲了个笑话，饭桌上有什么菜？把不同版本都留下，想不起来的地方写「待确认」。分享前，先征求照片里家人的意见。'},
  {id:'lantern',ref:'lantern',kind:'parody',tag:'民俗演绎',title:'走马灯能不能调成两倍速？',content:'地府售后答复，可加速，唯独童年暑假那一段，机器坚持按原速再放一遍。'},
  {id:'bridge',kind:'fiction',tag:'地府快讯',title:'奈何桥开通早高峰专线',content:'乘客凭昨晚没睡够的证明上车。途经再眯五分钟站、今天请假站，终点是明天一定早睡。没有这条线路，请勿出行寻找。'},
  {id:'quote',ref:'price',kind:'practical',tag:'办事准备',title:'询价时，把总价拆成哪几列？',content:'先把每一项写在单独一行。依次记录名称、数量、单价、是否必选、运输费用和改期条件。拿到第二份报价时，逐行对照，把没有列明的项目单独圈出来问。'},
  {id:'visit',ref:'team',kind:'practical',tag:'相互照顾',title:'把「有事找我」换成一件小事',content:'可以问「今天晚饭我给你送过去，还是明早陪你去一趟？」给对方留出拒绝和改时间的余地。对方愿意说起开心往事时，一起笑一笑也很好。'},
  {id:'directory',kind:'practical',ref:'directory',tag:'北京 · 机构',title:'先找对办理窗口',content:'在市民政局名录里查找机构全名，从机构详情核对地址和联络方式。出发前再问一次接待时段、办理窗口和预约方式。注意区分名称相近的机构。'},
  {id:'documents',kind:'practical',ref:'support',tag:'北京 · 材料',title:'证件和减免范围怎么核对？',content:'在北京离世并在本市殡仪馆火化时，请向窗口核对承办人和逝者的身份证，以及死亡医学证明或公安机关出具的死亡证明。逐项问清基础服务的免费范围、期限和超出部分的收费。由机构核验资格，请勿在这里上传证件。'},
  {id:'delivery',kind:'practical',ref:'terms',tag:'办事准备',title:'定下服务前，先约好如何交付',content:'把日期、地点、经办人、完成标准和需要的回执写下来。哪些情况可改期或取消？费用怎么退？涉及照片时，先征得家人同意，明确谁能看到、何时删除。'},
  {id:'receipt',kind:'practical',ref:'price',tag:'北京 · 收费',title:'验收时，把两份清单放在一起',content:'将事先确认的报价与结算清单逐项比对。核对实际数量、单价、另选项目和合计，发现差异先请对方说明，保留约定与结算凭据。'},
  {id:'spring',kind:'practical',ref:'spring',tag:'北京 · 节气',title:'清明，带一只风筝出门',content:'清明也有踏青、放风筝的习俗。可以和家人去散散步，聊聊小时候春游都带了什么。每个家庭都能选择自己的纪念方式。'},
  {id:'example',kind:'demo',tag:'填写样例',title:'一条家庭口述记录',content:'示例家庭 · 小林记下爸爸教自己钓鱼的那一天。时间大约在暑假，地点待家人补充。人物与故事为演示资料。'},
]
