export const slots=['车辆','出场','致辞','仪式','纪念物','散席']
export interface Option {
  id:string
  part:number
  name:string
  art:string
  cost:number
  line:string
}
function opt(part:number,id:string,name:string,art:string,cost:number,line:string):Option {
  return {part,id,name,art,cost,line}
}

export const comedy=[
  opt(0,'cab','无常专车','cab',80,'灵车卡在收费站。ETC 要求车主眨眼，车里四位，没一个办得到。'),
  opt(0,'bike','共享单车','bike',2,'告别完毕，亲友在坟头绕了三圈。导航说，前方两公里有还车点。'),
  opt(0,'sedan','八抬大轿','sedan',188,'轿杠咔嚓一声，超载了。师傅让我放下执念。我一松手，八个人连轿子一起弹上了天。'),
  opt(1,'dance','抬棺舞团','bear',120,'我在棺材里敲了三下，意思是晕车。领舞说，收到，副歌再来三遍。'),
  opt(1,'bow','本人谢幕','bow',0,'司仪请家属节哀。我从帘子后探出头，问这遍过了没。'),
  opt(1,'tear','代哭专席','pair',48,'哭到一半，师傅举起二维码。基础套餐只含抽泣，嚎啕请补差价。'),
  opt(2,'pal','损友致辞','mic',20,'“他生前总说，等忙完这阵就休息。”损友合上讲稿，“人事部问，周一能返岗吗？”'),
  opt(2,'self','本人录音','plug',0,'“听到这段录音，我应该已经……”后排的我喊，蓝牙连错了！'),
  opt(2,'bid','拼团悼词','book',6,'同一篇悼词拼了八单。念到第三段，台下站起来六个独生子。'),
  opt(3,'air','空气炸棺','oven',160,'风力调到最大。棺还在，纸替身已经从排风口抢先投胎。'),
  opt(3,'grill','碳烤火化','grill',160,'师傅问几分熟。纸替身翻了个面，说这辈子头一次自己决定火候。'),
  opt(3,'ice','冰镇还阳','ice',88,'冷柜一开，我坐了起来。司仪把黑纱一扯，背面印着“欢迎光临”。'),
  opt(3,'cloud','电子超度','plug',18,'上传到 99%，请完成人脸识别。孟婆把手机往棺上一扣，您自己跟它说。'),
  opt(4,'latte','骨灰拉花','latte',32,'叫号机喊了三遍“骨灰拿铁好了”。没人敢端，怕端走的是亲戚。'),
  opt(4,'policy','来世保险','seal',66,'保单写着“下辈子有房”。判官盖完章，递给我一个蜗牛壳。'),
  opt(4,'lottery','投胎志愿','wheel',10,'我填了“衣食无忧，想睡就睡”。录取通知书上印着猫砂盆的使用方法。'),
  opt(5,'soup','孟婆浓汤','soup',60,'散席后谁也想不起随了多少礼。账房一拍脑门，早知道最后再喝。'),
  opt(5,'pot','毛肚火锅','pot',60,'毛肚七上八下。纸替身看了半天，说这投胎流程怎么跟我的一样。'),
  opt(5,'wine','饯行酒','jar',36,'司仪说走一个。全桌一动不动，上一个走的还在台上。'),
]
export const ordinary=[
  opt(0,'own','自行到场','plain4',0,'提前把集合地点与到达时间告诉来宾。'),
  opt(0,'bus','集中接送','bus',600,'确认乘车人数、上车地点和返程时间。'),
  opt(1,'sit','围坐小聚','seats',0,'留出安静的位置，让大家自在地坐一会儿。'),
  opt(1,'garden','花园相聚','tree',300,'在树下迎接来宾，预留雨天的室内选择。'),
  opt(2,'story','亲友讲述','plain0',0,'请愿意开口的朋友讲一件相处的小事。'),
  opt(2,'read','读一封信','plain0',0,'由一位亲友朗读事先选好的文字。'),
  opt(3,'flower','一人一枝花','flowers',8,'每人一枝花，愿意的人可以亲手放下。'),
  opt(3,'rest','安静留念','lotus',0,'留几分钟安静的时间，自由表达想念。'),
  opt(4,'note','纪念小册','album',12,'每位来宾可以带走一本照片和故事集。'),
  opt(4,'seed','一株小树','tree',90,'和亲友一起选一处合适的位置种树。'),
  opt(5,'tea','茶点','tea',25,'备些茶点，散场前坐下来聊聊天。'),
  opt(5,'table','一起吃饭','seats',80,'按到场人数安排简餐，提前了解饮食偏好。'),
]
export const stageLabels:Record<string,string>={
  bike:'还车点 2 km →',sedan:'执念超重',cab:'请眨眼',air:'风力十级',first:'本人先到',late:'八抬空轿',byo:'自带毛肚',
  brief:'谢谢大家',ice:'欢迎回来',dance:'再来一遍',extra:'添双筷子',speed:'等等本人',grill:'两面金黄',
  policyLost:'请报保单号',cloud:'还差 1%',latte:'请取餐',last:'散场加演',lottery:'接受调剂',policy:'交房即住'
}
export const exclusions:Record<string,string>={tear:'拒绝哭戏',bid:'不搞拼团',wine:'不碰酒'}
export const byGuest=['flower','note','tea','table']
export const moods=[
  {label:'低调',intro:'三样就够了，别让我死得太贵。',ids:['cab','air','soup'],budget:300},
  {label:'排场',intro:'八抬大轿，吹得我先走一步。',ids:['sedan','dance','self','air','policy','wine'],budget:680},
  {label:'损友随意',intro:'麦给损友，命交给火锅。',ids:['bike','bow','pal','ice','latte','pot'],budget:210},
  {label:'自己选',intro:'从空白开始，六个环节都能跳过。',ids:[],budget:300},
]
export const normalStart={label:'简约相聚',intro:'从一场小型聚会开始，每个环节都能换或略过。',ids:['own','sit','story','flower','tea'],budget:1000}
