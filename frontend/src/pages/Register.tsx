import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { authService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { useAuthStore } from '../stores/authStore'
import { Lock, Mail, User, ShieldAlert, ArrowLeft, Eye, EyeOff, CheckCircle2, Phone } from 'lucide-react'

const registerSchema = z.object({
  fullName: z.string().min(2, 'Vui lòng nhập họ và tên'),
  email: z.string().email('Email không hợp lệ'),
  phone: z.string().optional(),
  username: z.string().min(3, 'Tên đăng nhập tối thiểu 3 ký tự').regex(/^[a-zA-Z0-9_]+$/, 'Tên đăng nhập chỉ chứa chữ cái, số và dấu gạch dưới'),
  password: z.string()
    .min(8, 'Mật khẩu phải từ 8 ký tự trở lên')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/, 'Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số')
})

type RegisterForm = z.infer<typeof registerSchema>

export default function Register() {
  const navigate = useNavigate()
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data: RegisterForm) => {
    setError(null)
    setSuccess(false)
    setLoading(true)
    try {
      const nameParts = data.fullName.trim().split(/\s+/)
      const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : data.fullName
      const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : 'User'

      const payload = {
        firstName: firstName || data.fullName,
        lastName: lastName || 'User',
        email: data.email,
        username: data.username,
        password: data.password,
        phone: data.phone || '0987654321'
      }

      const response = await authService.register(payload)
      const authPayload = response?.data || response
      const token = authPayload?.accessToken || authPayload?.token
      const userData = authPayload?.user

      setSuccess(true)
      reset()

      if (token && userData) {
        useAuthStore.getState().login(token, userData)
        useToastStore.getState().addToast('Đăng ký tài khoản thành công! Đang đăng nhập tự động...', 'success')
        setTimeout(() => navigate('/dashboard'), 1200)
      } else {
        useToastStore.getState().addToast('Đăng ký tài khoản thành công! Đang chuyển sang Đăng nhập...', 'success')
        setTimeout(() => navigate('/login'), 1500)
      }
    } catch (err: any) {
      let errMsg = 'Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.'
      if (err?.response?.data?.message) {
        errMsg = err.response.data.message
      } else if (err?.response?.data?.data && Array.isArray(err.response.data.data)) {
        errMsg = err.response.data.data.map((d: any) => d.message || d.field).join(', ')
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

      {/* LEFT COLUMN: Marketing & Showcase */}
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
            Join Employee Onboarding
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Khởi đầu sự nghiệp & <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">Đăng ký nhân sự</span> dễ dàng.
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            Dành cho nhân viên mới và ứng viên thử việc. Tự tạo tài khoản làm việc nội bộ để truy cập các tài nguyên báo cáo, quản lý khách hàng & nhiệm vụ cá nhân.
          </p>

          {/* Feature Badges */}
          <div className="space-y-3 pt-2">
            {[
              'Kích hoạt tài khoản thử việc ngay lập tức',
              'Được phân quyền tương ứng với vai trò công việc',
              'Kết nối trực tiếp hệ thống Quản lý Khách hàng & Sales',
            ].map((feat, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-700 text-sm font-semibold">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Floating Card Preview */}
          <div className="pt-4">
            <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-3xl p-5 shadow-xl shadow-blue-500/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-lg">
                  🚀
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Quy trình Onboarding 360</p>
                  <p className="text-sm font-extrabold text-slate-900">Tự động cấp quyền theo phòng ban</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">System Ready</span>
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

      {/* RIGHT COLUMN: Glassmorphism Floating Register Card */}
      <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <div className="w-full max-w-[480px] bg-white border border-white/90 rounded-[32px] p-8 lg:p-10 shadow-2xl shadow-blue-500/10 relative overflow-hidden animate-fade-in my-6">

          {/* Tab Switcher: Sign In vs Sign Up */}
          <div className="flex items-center p-1 bg-slate-100/80 rounded-2xl mb-8 border border-slate-200/60">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="flex-1 py-2.5 text-xs font-bold rounded-xl text-slate-500 hover:text-slate-900 transition-all text-center uppercase tracking-wider"
            >
              Đăng nhập
            </button>
            <button
              type="button"
              className="flex-1 py-2.5 text-xs font-extrabold rounded-xl bg-white text-blue-600 shadow-sm transition-all text-center uppercase tracking-wider"
            >
              Đăng ký
            </button>
          </div>

          {/* Sample Registration Quick Fill Button */}
          <div className="mb-4 p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100/80 flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-800">Mẫu thông tin thử nghiệm:</span>
            <button
              type="button"
              onClick={() => {
                const rand = Math.floor(Math.random() * 1000)
                setValue('fullName', 'Nguyễn Văn ' + rand)
                setValue('email', `testuser${rand}@abctech.com`)
                setValue('phone', '0987654' + String(rand).padStart(3, '0'))
                setValue('username', `testuser${rand}`)
                setValue('password', 'Abc@123456')
              }}
              className="py-1 px-3 bg-white hover:bg-emerald-100/60 rounded-xl text-xs font-bold text-emerald-700 border border-emerald-200 transition-all shadow-xs"
            >
              Tự động điền mẫu
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="form-label">Họ và tên *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('fullName')}
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className="form-input pl-10"
                />
              </div>
              {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="form-label">Email công ty (@abctech.com) *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="nguyenvana@abctech.com"
                  className="form-input pl-10"
                />
              </div>
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>

            <div>
              <label className="form-label">Số điện thoại di động *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('phone')}
                  type="text"
                  placeholder="0987654321"
                  className="form-input pl-10"
                />
              </div>
              {errors.phone && <p className="form-error">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="form-label">Tên đăng nhập *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...register('username')}
                  type="text"
                  placeholder="nguyenvana"
                  className="form-input pl-10"
                />
              </div>
              {errors.username && <p className="form-error">{errors.username.message}</p>}
            </div>

            <div>
              <label className="form-label">Mật khẩu mong muốn *</label>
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

            <div className="flex items-center gap-2 pt-1">
              <input type="checkbox" id="terms" required className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" defaultChecked />
              <label htmlFor="terms" className="text-xs font-semibold text-slate-600 cursor-pointer">
                Tôi đồng ý với chính sách bảo mật thông tin nội bộ.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary py-3.5 justify-center text-base font-bold shadow-md shadow-blue-500/25 rounded-[18px] mt-2"
            >
              {loading ? 'Đang gửi đơn...' : 'Gửi đơn đăng ký'}
            </button>
          </form>

          <div className="text-center mt-6 pt-6 border-t border-slate-100">
            <Link to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Quay lại trang Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
