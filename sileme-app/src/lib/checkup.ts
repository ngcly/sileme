export const checks=[
  ['方向与输入','旋转屏幕，输入一行测试字，确认发送按钮可见。'],
  ['读屏与缩放','用读屏顺着标题、按钮、提示走一遍，放大后仍能操作。'],
  ['网络恢复','暂时断网，再连回原网络。核对对方的信号次数和任务状态。'],
  ['守护演练','用示例身份确认收到演练，再核对两边回执。'],
  ['家庭协作','用家庭专属邀请认领一个任务，在另一端核对并撤销权限。'],
  ['家庭音视频','双方同意后用测试画面和声音互换主持。检查静音、锁屏、重连和关闭采集。'],
  ['询价与交付','核对模拟报价、选择、交付与退款进度是否一致。'],
  ['单人互动','从进场到第一件道具是否顺手？能解释投票结果吗？'],
  ['好友彩排','接受岗位、提交方案，让朋友在另一端确认。'],
] as const
export type CheckRow={marks:number[];sent:number;seen:number}
export type PairView={id:string;until:number;mine:CheckRow;peer?:CheckRow;owner:boolean}
export type PairAction={op:'read'|'probe'}|{op:'open'|'join';token:string}|
  {op:'mark';id:string;index:number;value:number}|{op:'end';id:string}|
  {op:'pulse'|'seen';id:string;value:number}
