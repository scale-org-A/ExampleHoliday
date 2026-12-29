import React from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { authService } from '../services/services'
import { Key, ShieldAlert, ArrowLeft, CheckCircle2 } from 'lucide-react'

const resetSchema = z.object({
  token: z.string().min(5, 'Token is required'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters')
})

type ResetForm = z.infer<typeof resetSchema>

export default function ResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const urlToken = searchParams.get('token') || ''
  
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
    defaultValues: { token: urlToken, newPassword: '' }
  })

  const onSubmit = async (data: ResetForm) => {
    setError(null)
    setSuccess(false)
    setLoading(true)
    try {
      await authService.resetPassword(data)
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err: any) {
      setError(err?.message || 'Failed to reset password. Check if your token is valid.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 overflow-hidden" style={{background: 'linear-gradient(135deg, #F0F4FA 0%, #E6EFF8 50%, #EDF4FC 100%)'}}>
      {/* Exact Master Design System background decorative circles */}
      <div className="fixed -top-40 -left-40 w-[650px] h-[650px] rounded-full bg-blue-300/35 blur-[110px] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -right-40 w-[750px] h-[750px] rounded-full bg-blue-300/35 blur-[120px] pointer-events-none z-0" />
      <div className="fixed top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-200/25 blur-[100px] pointer-events-none z-0" />

      <div className="w-full max-w-[460px] bg-white border border-white/80 rounded-[28px] p-9 shadow-2xl shadow-blue-500/10 relative z-10 overflow-hidden animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/25 text-white font-black text-2xl">
            A
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 uppercase">TẠO MẬT KHẨU MỚI</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1.5">Hệ thống Enterprise CRM - ABC Technology</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700 text-sm font-semibold">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-700 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>Đặt lại mật khẩu thành công! Đang chuyển hướng sang Đăng nhập...</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="form-label">Mã Token khôi phục *</label>
            <input
              {...register('token')}
              type="text"
              placeholder="Dán token khôi phục"
              className="form-input"
            />
            {errors.token && <p className="form-error">{errors.token.message}</p>}
          </div>

          <div>
            <label className="form-label">Mật khẩu mới *</label>
            <div className="relative">
              <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                {...register('newPassword')}
                type="password"
                placeholder="••••••••••••"
                className="form-input pl-10"
              />
            </div>
            {errors.newPassword && <p className="form-error">{errors.newPassword.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-primary py-3.5 justify-center text-base font-bold shadow-md shadow-blue-500/25 rounded-[14px]"
          >
            {loading ? 'Đang xử lý...' : 'Xác nhận mật khẩu mới'}
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-slate-100">
          <Link to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  )
}
