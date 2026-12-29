import { useNavigation, useProfile } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import { Plus, Shield, ShieldCheck } from 'lucide-react'

export default function PrivacyPage() {
  const { setCurrentPage } = useNavigation()
  const { privacySettings, setPrivacySettings, seriousMode, setSeriousMode } = useProfile()

  return (
    <div className="bg-surface min-h-screen pb-20">
      <PageHeader title="隐私保护" onBack={() => setCurrentPage('profile')} />
      <div className="p-5 space-y-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-700">您的隐私保护设置将在系统确认您离世后自动执行，确保个人信息不被滥用。</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-brand mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-medium text-gray-800">正经版模式</div>
              <div className="text-xs text-gray-400 mt-0.5">
                隐藏所有恶搞与虚构内容，仅展示真实规划与服务工具
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={seriousMode}
            aria-label="正经版模式"
            onClick={() => setSeriousMode(v => !v)}
            className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${seriousMode ? 'bg-brand' : 'bg-gray-200'}`}
          >
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${seriousMode ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">身后数据处理</p>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-50">
            <div>
              <div className="text-sm font-medium text-gray-800">自动清除手机数据</div>
              <div className="text-xs text-gray-400 mt-0.5">聊天记录、照片、隐私文件将被安全删除</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, autoErase: !s.autoErase }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.autoErase ? 'bg-alert' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.autoErase ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-50">
            <div>
              <div className="text-sm font-medium text-gray-800">设备锁定保护</div>
              <div className="text-xs text-gray-400 mt-0.5">离世后设备自动锁定，防止他人访问</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, lockDevice: !s.lockDevice }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.lockDevice ? 'bg-brand' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.lockDevice ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4">
            <div>
              <div className="text-sm font-medium text-gray-800">通知紧急联系人</div>
              <div className="text-xs text-gray-400 mt-0.5">自动向联系人发送数字遗产移交通知</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, notifyContacts: !s.notifyContacts }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.notifyContacts ? 'bg-brand' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.notifyContacts ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">数字遗产执行人</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center text-brand font-bold text-sm">
              {privacySettings.dataExecutorName.slice(0, 1)}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">{privacySettings.dataExecutorName}</div>
              <div className="text-xs text-gray-400">负责执行数字资产移交与数据清理</div>
            </div>
            <button
              onClick={() => setCurrentPage('contacts')}
              className="text-xs text-brand font-medium"
            >
              更换
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">账号注销计划</p>
          <div className="space-y-2">
            {['微信', '支付宝', '微博', '抖音'].map(app => (
              <div key={app} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{app}</span>
                <span className="text-xs px-2 py-1 bg-green-50 text-green-600 rounded-full">已设置注销</span>
              </div>
            ))}
            <button className="mt-2 w-full py-2 border border-dashed border-gray-300 rounded-xl text-sm text-gray-400 flex items-center justify-center gap-1">
              <Plus className="w-4 h-4" />
              添加账号
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
