// Only application notices and curated references. No private activity is used for scheduling.
export const notices=[
  ['guide','家属办事指南可以直接查材料。','先选办理地区，再查需要携带的材料、费用和经办窗口。准备清单只在本标签页保存，无需创建家庭。','查看家属办事','tasks'],
  ['message','签完到，可以给家人写条平安消息。','本机签到只记在当前浏览器。编辑好消息、复制后，请在自己的聊天工具里发送。','写条平安消息','check-in'],
  ['compare','询价前，先核对费用明细。','办事指南提供准备清单和询问范本，可按项目核对服务内容。机构、报价和订单使用模拟资料。','打开办事指南','policy'],
  ['letter','回忆小屋里，故事和信分开保存。','家庭故事对馆内成员可见。留言簿里的新信默认仅自己可见。','查看家庭纪念','memorial'],
  ['guard','亲友守护支持局域网演练。','邀请一位同网亲友试试接收和签收站内提醒。演练不会发送短信或拨打电话。','查看亲友守护','care'],
  ['book','生前档案和我的待办分开统计。','勾选待办只更新清单进度。进入生前规划可以逐项整理意愿。','打开生前规划','planning'],
  ['network','双端配对可以检查同网连接。','在电脑和手机上打开设备自检，按页面提示完成配对，确认两端都能收到测试信号。','打开设备自检','checkup'],
  ['memo','办事问法可以带到窗口逐项核对。','在办事指南查看费用问题，按需复制。示例价格仅供演练，具体项目以现场核对为准。','查看办事指南','policy'],
  ['quote','询价可以由一人直接发起。','在同一局域网里向模拟商家询价，可先核对运费、包装与有效期，无需邀请家属。','查看家属办事','tasks'],
  ['bouquet','模拟花束成团后，可以单独退订。','在我的拼团里核对订单。选择退订只影响本人，示例订单不会付款或配送。','查看服务与订单','records'],
] as const

// Local test calendar. Empty dates deliberately have no station notice.
export const calendar=[
  'guide','message','compare','letter','guard','book','network',
  'quote','','memo','','bouquet','','',
  'letter','','book','','message','','',
  'guide','','guard','','compare','','network',
] as const

// Dates below are mock feed entries, not the publication or effective dates of the linked documents.
export const policyFeed=[
  {source:'support',added:'2026-12-30',title:'北京 · 惠民殡葬政策查询',ask:'这项服务适用哪份文件？如何确认办理条件、范围和所需材料？'},
  {source:'price',added:'2026-12-29',title:'北京 · 殡葬服务明码标价',ask:'能否提供现行价目表，标出每个项目的计价单位、包含内容与可选费用？'},
] as const
