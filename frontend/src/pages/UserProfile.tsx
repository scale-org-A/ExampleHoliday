import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useAuthStore } from '../stores/authStore'
import { userService } from '../services/services'
import { ShieldCheck, Lock, Edit2, User as UserIcon, Upload, CheckCircle2 } from 'lucide-react'
import api from '../services/api'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional()
})

const passwordSchema = z.object({
  oldPassword: z.string().min(6, 'Password is required'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters')
})

type ProfileForm = z.infer<typeof profileSchema>
type PasswordForm = z.infer<typeof passwordSchema>

export default function UserProfile() {
  const { user, updateUser } = useAuthStore()
  const [profileSuccess, setProfileSuccess] = React.useState(false)
  const [pwdSuccess, setPwdSuccess] = React.useState(false)
  const [uploading, setUploading] = React.useState(false)

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('entityType', 'USER')
    formData.append('entityId', String(user?.id || 0))

    try {
      const response = await api.post('/uploads', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      const uploadId = response.data.id
      const avatarUrl = `/api/v1/uploads/${uploadId}`

      const fullName = user?.fullName || 'System Administrator'
      const names = fullName.trim().split(/\s+/)
      const defaultFirstName = names[0] || 'System'
      const defaultLastName = names.slice(1).join(' ') || 'User'

      await userService.updateProfile({
        firstName: user?.firstName || defaultFirstName,
        lastName: user?.lastName || defaultLastName,
        avatar: avatarUrl
      })
      updateUser({ 
        avatar: avatarUrl,
        firstName: user?.firstName || defaultFirstName,
        lastName: user?.lastName || defaultLastName
      })
      setProfileSuccess(true)
    } catch (err: any) {
      console.error('Failed to upload avatar:', err)
      alert(err?.message || 'Failed to upload avatar')
    } finally {
      setUploading(false)
    }
  }

  const { register: regProfile, handleSubmit: submitProfile } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { 
      firstName: user?.firstName || '', 
      lastName: user?.lastName || '', 
      phone: user?.phone || '' 
    }
  })

  const { register: regPwd, handleSubmit: submitPwd, reset: resetPwd } = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema)
  })

  const onUpdateProfile = async (data: ProfileForm) => {
    setProfileSuccess(false)
    try {
      await userService.updateProfile(data)
      updateUser({
        firstName: data.firstName,
        lastName: data.lastName,
        fullName: `${data.firstName} ${data.lastName}`,
        phone: data.phone
      })
      setProfileSuccess(true)
    } catch (err) {
      alert('Failed to update profile settings')
    }
  }

  const onChangePassword = async (data: PasswordForm) => {
    setPwdSuccess(false)
    try {
      await userService.changePassword({
        currentPassword: data.oldPassword,
        newPassword: data.newPassword,
        confirmPassword: data.newPassword
      })
      setPwdSuccess(true)
      resetPwd()
    } catch (err) {
      alert('Failed to update password. Verify old password is correct.')
    }
  }

  return (
    <div className="crm-page animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-200">
          <UserIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Profile</h1>
          <p className="text-sm text-slate-500">Configure personal account details and security settings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Edit Profile */}
        <Card className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Personal Information</h3>
              <p className="text-xs text-slate-400">Update contact profile details</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="relative group shrink-0">
              {user?.avatar ? (
                <img 
                  src={user.avatar.startsWith('http') || user.avatar.startsWith('/') ? user.avatar : `/api/v1/uploads/${user.avatar}`} 
                  alt="Avatar" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-500/20" 
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                  {user?.fullName ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : <UserIcon className="w-6 h-6" />}
                </div>
              )}
            </div>
            <div>
              <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 text-xs font-semibold rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <Upload className="w-3.5 h-3.5 text-slate-400" />
                {uploading ? 'Uploading...' : 'Change Photo'}
                <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" disabled={uploading} />
              </label>
              <p className="text-[10px] text-slate-400 mt-1.5">Accepts JPG, PNG. Max 5MB.</p>
            </div>
          </div>

          {profileSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
              Profile settings saved successfully!
            </div>
          )}

          <form onSubmit={submitProfile(onUpdateProfile)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">First Name</label>
                <input {...regProfile('firstName')} type="text" className="form-input" />
              </div>
              <div>
                <label className="form-label">Last Name</label>
                <input {...regProfile('lastName')} type="text" className="form-input" />
              </div>
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <input {...regProfile('phone')} type="text" className="form-input" />
            </div>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </form>
        </Card>

        {/* Change Password */}
        <Card className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Security Credentials</h3>
              <p className="text-xs text-slate-400">Change password to protect system profile access</p>
            </div>
          </div>

          {pwdSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-700 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
              Password credentials updated successfully!
            </div>
          )}

          <form onSubmit={submitPwd(onChangePassword)} className="space-y-4">
            <div>
              <label className="form-label">Current Password</label>
              <input {...regPwd('oldPassword')} type="password" className="form-input" />
            </div>
            <div>
              <label className="form-label">New Password</label>
              <input {...regPwd('newPassword')} type="password" className="form-input" />
            </div>
            <Button type="submit" variant="primary">
              Update Credentials
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
