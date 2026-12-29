import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { authService } from '../services/services'
import { ShieldAlert, ArrowLeft, Mail, Key, CheckCircle2 } from 'lucide-react'

const forgotSchema = z.object({
  usernameOrEmail: z.string().min(3, 'Username or email is required')
})

const resetSchema = z.object({
  token: z.string().min(5, 'Reset token is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters')
})

type ForgotForm = z.infer<typeof forgotSchema>
type ResetForm = z.infer<typeof resetSchema>

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = React.useState<1 | 2>(1)
  const [error, setError] = React.useState<string | null>(null)
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  const { register: regForgot, handleSubmit: handleForgot, reset: resetForgot, formState: { errors: errorsForgot } } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema)
  })

  const { register: regReset, handleSubmit: handleReset, reset: resetReset, formState: { errors: errorsReset } } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema)
  })

  const onForgotSubmit = async (data: ForgotForm) => {
    setError(null)
    setSuccessMsg(null)
    setLoading(true)
    try {
      await authService.forgotPassword(data)
      setSuccessMsg('Reset token generated! Please check system logs for the token.')
      resetForgot()
      setStep(2)
    } catch (err: any) {
      setError(err?.message || 'Failed to submit forgot password request.')
    } finally {
      setLoading(false)
    }
  }

  const onResetSubmit = async (data: ResetForm) => {
    setError(null)
    setSuccessMsg(null)
    setLoading(true)
    try {
      await authService.resetPassword(data)
      setSuccessMsg('Password reset successfully! Redirecting to login...')
      resetReset()
      setTimeout(() => navigate('/login'), 2000)
    } catch (err: any) {
      setError(err?.message || 'Failed to reset password. Check if token is correct.')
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
          <h1 className="text-xl font-bold tracking-tight text-slate-900 uppercase">QUÊN MẬT KHẨU</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1.5">Hệ thống Enterprise CRM - ABC Technology</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700 text-sm font-semibold">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-700 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>{successMsg}</span>
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleForgot(onForgotSubmit)} className="space-y-5">
            <div>
              <label className="form-label">Tên đăng nhập hoặc Email *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...regForgot('usernameOrEmail')}
                  type="text"
                  placeholder="admin@abctech.com"
                  className="form-input pl-10"
                />
              </div>
              {errorsForgot.usernameOrEmail && <p className="form-error">{errorsForgot.usernameOrEmail.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary py-3.5 justify-center text-base font-bold shadow-md shadow-blue-500/25 rounded-[14px]"
            >
              {loading ? 'Đang xử lý...' : 'Gửi yêu cầu khôi phục'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset(onResetSubmit)} className="space-y-4">
            <div>
              <label className="form-label">Mã Token khôi phục *</label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...regReset('token')}
                  type="text"
                  placeholder="Dán token UUID khôi phục"
                  className="form-input pl-10"
                />
              </div>
              {errorsReset.token && <p className="form-error">{errorsReset.token.message}</p>}
            </div>

            <div>
              <label className="form-label">Mật khẩu mới *</label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  {...regReset('newPassword')}
                  type="password"
                  placeholder="••••••••••••"
                  className="form-input pl-10"
                />
              </div>
              {errorsReset.newPassword && <p className="form-error">{errorsReset.newPassword.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary py-3.5 justify-center text-base font-bold shadow-md shadow-blue-500/25 rounded-[14px]"
            >
              {loading ? 'Đang đặt lại...' : 'Đặt lại mật khẩu'}
            </button>
          </form>
        )}

        <div className="text-center mt-6 pt-6 border-t border-slate-100">
          <Link to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  )
}
