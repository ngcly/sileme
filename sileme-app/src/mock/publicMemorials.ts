export const PUBLIC_MEMORIALS = [
  {
    id: 'p1',
    name: '李秀珍',
    birthDate: '1945-06-18',
    deathDate: '2023-03-02',
    avatar: '/hall/roses.webp',
    biography: '慈祥的母亲与奶奶，一生为家人操劳，笑容温暖了所有人。晚年喜欢侍弄花草，院子里四季有花。',
    visits: 342,
    hasAvatar: true,
  },
  {
    id: 'p2',
    name: '王志远',
    birthDate: '1938-11-03',
    deathDate: '2022-07-15',
    avatar: '/hall/school.webp',
    biography: '退休教师，执教四十年，桃李满天下，学生遍布全国各地。',
    visits: 198,
    hasAvatar: false,
  },
  {
    id: 'p3',
    name: '陈美华',
    birthDate: '1952-04-22',
    deathDate: '2024-01-08',
    avatar: '/hall/envelope.webp',
    biography: '热爱生活的厨师，做了一辈子好菜，暖了无数人的胃。笑声爽朗，邻里口碑极好。',
    visits: 87,
    hasAvatar: true,
  },
]

export const PUBLIC_TIMELINES: Record<string, { year: string; event: string }[]> = {
  p1: [
    { year: '1945', event: '出生于浙江绍兴，家中幺女' },
    { year: '1963', event: '与丈夫李建民结婚' },
    { year: '1965', event: '长子李明出生' },
    { year: '1969', event: '次女李华出生' },
    { year: '1985', event: '随子女迁居上海' },
    { year: '2005', event: '长孙出生，升级成为奶奶' },
    { year: '2020', event: '四世同堂，阖家团圆' },
    { year: '2023', event: '辞世，享年77岁' },
  ],
  p2: [
    { year: '1938', event: '出生于湖南长沙' },
    { year: '1960', event: '毕业于湖南师范大学，开始执教生涯' },
    { year: '1965', event: '与王淑华结婚' },
    { year: '1978', event: '恢复高考，所带班级升学率全县第一' },
    { year: '1998', event: '荣获省级优秀教师称号' },
    { year: '2000', event: '退休，继续义务辅导贫困学生' },
    { year: '2022', event: '辞世，享年83岁' },
  ],
  p3: [
    { year: '1952', event: '出生于广东顺德，厨师世家' },
    { year: '1970', event: '进入国营饭店学厨，师从名厨' },
    { year: '1980', event: '开设自家小馆，生意兴隆' },
    { year: '1992', event: '餐馆扩建，成为街坊聚集地' },
    { year: '2010', event: '退休，仍坚持为家人做饭' },
    { year: '2024', event: '辞世，享年71岁' },
  ],
}

export const PUBLIC_MESSAGES: Record<string, { name: string; text: string; time: string; emoji: string }[]> = {
  p1: [
    { name: '李明', text: '妈妈，儿子想你了。院子里的月季又开了，你最喜欢的那株。', time: '2小时前', emoji: '👨' },
    { name: '小孙女李婷', text: '奶奶，今天考了100分，您最爱看我这样了 🌸', time: '昨天', emoji: '👧' },
    { name: '邻居张阿姨', text: '秀珍，你走了之后我才发现，你笑起来的样子一直在我脑子里。', time: '3天前', emoji: '👩' },
  ],
  p2: [
    { name: '学生赵磊', text: '王老师，您当年说的"学问要扎根"，我一直记得。谢谢您。', time: '1天前', emoji: '👦' },
    { name: '同事刘老师', text: '志远兄，想你了。咱们那时一起改卷子到深夜的日子真好。', time: '4天前', emoji: '👨' },
    { name: '女儿王芳', text: '爸，女儿来看您了。您说过只要肯努力就没有过不去的坎，我记住了。', time: '1周前', emoji: '👩' },
  ],
  p3: [
    { name: '儿子陈强', text: '妈，今天我按您的方子做了红烧肉，味道差远了。还是您做的好吃。', time: '5小时前', emoji: '👦' },
    { name: '老顾客刘先生', text: '陈姐，您那碗鱼头豆腐汤是我这辈子吃过最好喝的。', time: '2天前', emoji: '👨' },
    { name: '街坊王婶', text: '美华啊，院子里安静多了，大家都挺想你的。', time: '5天前', emoji: '👩' },
  ],
}
