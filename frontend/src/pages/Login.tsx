import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useAuthStore } from '../stores/authStore'
import { authService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { Lock, Mail, ShieldAlert, Eye, EyeOff, Building2 } from 'lucide-react'

const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

type LoginForm = z.infer<typeof loginSchema>

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginForm) => {
    setError(null)
    setLoading(true)
    try {
      const response = await authService.login({
        login: data.username,
        password: data.password
      })
      
      const authPayload = response?.data || response
      const token = authPayload?.accessToken || authPayload?.token
      const userData = authPayload?.user

      if (!token || !userData) {
        throw new Error('Đăng nhập thất bại: Máy chủ không trả về thông tin xác thực.')
      }

      login(token, userData)
      reset()
      useToastStore.getState().addToast(`Đăng nhập thành công! Chào mừng ${userData.fullName || userData.username}.`, 'success')
      navigate('/dashboard')
    } catch (err: any) {
      let errMsg = 'Đăng nhập thất bại. Vui lòng kiểm tra tên đăng nhập và mật khẩu.'
      if (err?.message === 'Network Error' || err?.code === 'ERR_NETWORK') {
        errMsg = 'Không thể kết nối Backend Server (http://localhost:8080). Vui lòng đảm bảo Backend Server (Spring Boot) đang chạy.'
      } else if (typeof err === 'string') {
        errMsg = err
      } else if (err?.message) {
        errMsg = err.message
      }
      setError(errMsg)
      useToastStore.getState().addToast(errMsg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #F0F4FA 0%, #E6EFF8 50%, #EDF4FC 100%)'}}>
      {/* Background Decorative Blobs */}
      <div className="fixed -top-32 -left-32 w-[700px] h-[700px] rounded-full bg-blue-400/25 blur-[130px] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -right-40 w-[800px] h-[800px] rounded-full bg-cyan-300/25 blur-[140px] pointer-events-none z-0" />
      <div className="fixed top-1/2 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-300/20 blur-[130px] pointer-events-none z-0" />

      {/* LEFT COLUMN: Marketing & Dashboard Showcase */}
      <div className="hidden lg:flex lg:col-span-7 flex-col justify-between p-12 lg:p-16 relative z-10">
        {/* Brand Header */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center font-black text-white text-2xl shadow-lg shadow-blue-500/25 shrink-0">
            A
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 leading-none tracking-tight block">Enterprise CRM</span>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mt-0.5">ABC Technology Portal</span>
          </div>
        </div>

        {/* Hero Marketing Content */}
        <div className="my-auto space-y-8 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Commercial SaaS Platform 2.0
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Quản lý doanh số & <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">Tăng trưởng quy mô</span> vượt trội.
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            Hệ thống Quản trị Quan hệ Khách hàng Enterprise CRM cung cấp giải pháp toàn diện cho đội ngũ Sales, Marketing và Ban Giám đốc quản lý Lead, Cơ hội bán hàng, Hợp đồng & Báo cáo thời gian thực.
          </p>

          {/* Feature Badges */}
          <div className="space-y-3 pt-2">
            {[
              'Phân tích Pipeline & Báo cáo doanh số thời gian thực',
              'Tự động hóa quy trình Chuyển đổi Lead & Báo giá Hợp đồng',
              'Bảo mật dữ liệu phân quyền chuẩn Enterprise 360°',
            ].map((feat, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-700 text-sm font-semibold">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Floating Analytics Card Preview */}
          <div className="pt-4">
            <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-3xl p-5 shadow-xl shadow-blue-500/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-lg">
                  📊
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Doanh thu tháng này (WON)</p>
                  <p className="text-xl font-extrabold text-slate-900">1.25B VNĐ <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">+18.3%</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-500">45 Cơ hội bán hàng</p>
                <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">Live Sync</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-slate-400 font-medium flex items-center gap-6">
          <span>© 2026 ABC Technology Co., Ltd.</span>
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
        </div>
      </div>

      {/* RIGHT COLUMN: Glassmorphism Floating Login Card */}
      <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <div className="w-full max-w-[460px] bg-white border border-white/90 rounded-[32px] p-9 lg:p-10 shadow-2xl shadow-blue-500/10 relative overflow-hidden animate-fade-in">

          {/* Tab Switcher: Sign In vs Sign Up */}
          <div className="flex items-center p-1 bg-slate-100/80 rounded-2xl mb-8 border border-slate-200/60">
            <button
              type="button"
              className="flex-1 py-2.5 text-xs font-extrabold rounded-xl bg-white text-blue-600 shadow-sm transition-all text-center uppercase tracking-wider"
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="flex-1 py-2.5 text-xs font-bold rounded-xl text-slate-500 hover:text-slate-900 transition-all text-center uppercase tracking-wider"
            >
              Đăng ký
            </button>
          </div>

          {/* Quick Demo Login Preset Buttons */}
          <div className="mb-6 p-3 bg-blue-50/70 rounded-2xl border border-blue-100/80">
            <p className="text-[11px] font-bold text-blue-700 uppercase tracking-wider mb-2">Tài khoản Demo có sẵn (Nhấn để điền):</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setValue('username', 'admin'); setValue('password', 'Admin@123') }}
                className="flex-1 py-1.5 px-2 bg-white hover:bg-blue-100/60 rounded-xl text-xs font-bold text-blue-700 border border-blue-200 transition-all text-center"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => { setValue('username', 'manager'); setValue('password', 'Manager@123') }}
                className="flex-1 py-1.5 px-2 bg-white hover:bg-blue-100/60 rounded-xl text-xs font-bold text-blue-700 border border-blue-200 transition-all text-center"
              >
                Manager
              </button>
              <button
                type="button"
                onClick={() => { setValue('username', 'sales'); setValue('password', 'Sales@123') }}
                className="flex-1 py-1.5 px-2 bg-white hover:bg-blue-100/60 rounded-xl text-xs font-bold text-blue-700 border border-blue-200 transition-all text-center"
              >
                Sales
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="form-label">Tên đăng nhập / Email *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('username')}
                  type="text"
                  placeholder="admin@abctech.com"
                  className="form-input pl-10"
                />
              </div>
              {errors.username && <p className="form-error">{errors.username.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="form-label mb-0">Mật khẩu *</label>
                <Link to="/forgot-password" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">Quên mật khẩu?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className="form-input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
              {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" defaultChecked />
                <span className="text-xs font-semibold text-slate-600">Ghi nhớ đăng nhập</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary py-3.5 justify-center text-base font-bold shadow-md shadow-blue-500/25 rounded-[18px]"
            >
              {loading ? 'Đang xác thực...' : 'Đăng nhập vào hệ thống'}
            </button>
          </form>

          {/* Social SSO Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hoặc tiếp tục với</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* SSO Provider Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => useToastStore.getState().addToast('Single Sign-On (SSO) is enabled via Admin panel.', 'info')}
              className="flex items-center justify-center h-11 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors shadow-xs"
              title="Google Workspace SSO"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => useToastStore.getState().addToast('Microsoft Azure AD SSO is active.', 'info')}
              className="flex items-center justify-center h-11 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors shadow-xs"
              title="Microsoft Azure AD SSO"
            >
              <svg className="w-5 h-5" viewBox="0 0 23 23">
                <path fill="#f35325" d="M1 1h10v10H1z" />
                <path fill="#81bc06" d="M12 1h10v10H12z" />
                <path fill="#05a6f0" d="M1 12h10v10H1z" />
                <path fill="#ffba08" d="M12 12h10v10H12z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => useToastStore.getState().addToast('Apple ID SSO is available.', 'info')}
              className="flex items-center justify-center h-11 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors shadow-xs"
              title="Apple ID SSO"
            >
              <svg className="w-5 h-5 fill-slate-900" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.16-1.9-14.49-6.09-3.26-2.63-7.14-7.24-11.66-13.84-6.4-9.33-11.58-19.98-15.54-31.96-3.96-11.97-5.94-23.77-5.94-35.4 0-14.97 3.73-27.42 11.19-37.36 7.46-9.94 16.92-14.98 28.38-15.12 4.48 0 9.49 1.15 15.02 3.44 5.54 2.29 9.39 3.44 11.57 3.44 1.96 0 5.86-1.15 11.7-3.44 5.84-2.29 10.66-3.38 14.45-3.28 10.74.55 19.64 4.54 26.69 11.98-9.43 5.66-14.03 13.56-13.8 23.69.23 7.82 3.16 14.51 8.79 20.08 5.62 5.56 12.56 8.76 20.8 9.59-2.39 7.07-5.59 14.36-9.61 21.87zM119.22 31.62c0-6.95 2.5-13.43 7.5-19.45 5-6.02 11.31-9.74 18.93-11.16.54 7.29-1.8 13.97-7.01 20.04-5.21 6.07-11.66 9.68-19.42 10.82-.12-.08-.12-.13-.12-.25z" />
              </svg>
            </button>
          </div>

          <div className="text-center mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-medium">
              Chưa có tài khoản nhân viên? <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">Tự đăng ký thử việc</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
