import React, { useState, useEffect, useRef } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import {
  LayoutDashboard, Users, ShieldAlert, Briefcase, UserCheck,
  Layers, CheckSquare, Bell, Settings, LogOut, User as UserIcon, BarChart3,
  FileText, FileCheck, HelpCircle, Megaphone, Building2, Check, Inbox,
  ChevronRight, Search, Plus, X, Globe, Menu
} from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notificationService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { Avatar } from '../components/ui/Avatar'
import { useLanguageStore } from '../stores/useLanguageStore'

const MENU_GROUPS = [
  {
    label: 'Main Portal',
    items: [
      { name: 'Dashboard',     path: '/dashboard',     icon: LayoutDashboard, roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Customers',     path: '/customers',     icon: UserCheck,        roles: ['ADMIN','MANAGER','SALES','SUPPORT'] },
      { name: 'Leads',         path: '/leads',         icon: Users,            roles: ['ADMIN','MANAGER','SALES','MARKETING'] },
      { name: 'Opportunities', path: '/opportunities', icon: Briefcase,        roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Quotations',    path: '/quotations',    icon: FileText,         roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Contracts',     path: '/contracts',     icon: FileCheck,        roles: ['ADMIN','MANAGER','SALES'] },
    ]
  },
  {
    label: 'Services & Support',
    items: [
      { name: 'Tickets',       path: '/tickets',       icon: HelpCircle,       roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Campaigns',     path: '/campaigns',     icon: Megaphone,        roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Tasks',         path: '/tasks',         icon: CheckSquare,      roles: ['ADMIN','MANAGER','SALES'] },
      { name: 'Reports',       path: '/reports',       icon: BarChart3,        roles: ['ADMIN','MANAGER'] },
    ]
  },
  {
    label: 'System Admin',
    items: [
      { name: 'Departments',   path: '/departments',   icon: Building2,        roles: ['ADMIN','MANAGER'] },
      { name: 'Users',         path: '/users',         icon: ShieldAlert,      roles: ['ADMIN'] },
      { name: 'Roles',         path: '/roles',         icon: Layers,           roles: ['ADMIN'] },
      { name: 'Settings',      path: '/settings',      icon: Settings,         roles: ['ADMIN'] },
    ]
  }
]

export default function MainLayout() {
  const { user, logout } = useAuthStore()
  const { language, setLanguage } = useLanguageStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)
  const queryClient = useQueryClient()

  const { data: notifRes } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationService.listNotifications(),
    enabled: !!user
  })
  const { data: unreadRes } = useQuery({
    queryKey: ['unreadCount'],
    queryFn: () => notificationService.getUnreadCount(),
    enabled: !!user,
    refetchInterval: 15000
  })

  const notifications = notifRes?.data || []
  const unreadCount   = unreadRes?.data || 0

  const markReadMutation = useMutation({
    mutationFn: (id: number) => notificationService.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['unreadCount'] })
    }
  })
  const markAllReadMutation = useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['unreadCount'] })
    }
  })

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    useToastStore.getState().addToast('Signed out successfully.', 'info')
    navigate('/login')
  }

  const userRoles = user?.roles || []
  const currentMenu = MENU_GROUPS.flatMap(g => g.items).find(i => i.path === location.pathname)

  return (
    <div className="flex h-screen overflow-hidden relative">
      
      {/* Dynamic Background Gradients & Dotted Pattern */}
      <div className="fixed inset-0 bg-dots opacity-[0.04] pointer-events-none z-0"></div>
      <div className="fixed top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-emerald-400/8 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] right-[15%] w-[450px] h-[450px] rounded-full bg-purple-500/8 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-cyan-400/8 blur-[120px] pointer-events-none z-0"></div>

      {/* ======== SIDEBAR ======== */}
      <aside className="crm-sidebar z-10">
        {/* Logo */}
        <div className="h-[72px] flex items-center px-6 border-b border-slate-200/60 shrink-0">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center font-black text-white text-xl shadow-md shadow-blue-500/25 shrink-0">
              A
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-900 leading-none tracking-tight">Enterprise CRM</p>
              <p className="text-[10px] text-blue-600 leading-none mt-1 uppercase font-bold tracking-wider">ABC Technology</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-6 no-scrollbar">
          {MENU_GROUPS.map(group => {
            const visible = group.items.filter(item =>
              item.roles.some(r => userRoles.includes(r))
            )
            if (visible.length === 0) return null
            return (
              <div key={group.label} className="space-y-2">
                <p className="section-title">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {visible.map(item => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path ||
                      (item.path !== '/dashboard' && location.pathname.startsWith(item.path))
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        className={isActive ? 'nav-item-active' : 'nav-item'}
                      >
                        <Icon className="w-4.5 h-4.5 shrink-0 stroke-[2]" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>

        {/* User profile section */}
        <div className="shrink-0 border-t border-slate-200/60 p-4 space-y-2">
          <Link to="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-blue-50/70 transition-colors group">
            <Avatar
              name={user?.fullName}
              src={user?.avatar}
              size="md"
              online={true}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{user?.fullName}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-all font-semibold"
          >
            <LogOut className="w-4.5 h-4.5 stroke-[2]" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ======== MAIN AREA ======== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden z-10">

        {/* HEADER */}
        <header className="crm-header">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400 font-medium">CRM</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 stroke-[2.5]" />
            <span className="font-semibold text-slate-900">
              {currentMenu?.name || 'Dashboard'}
            </span>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">

            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 text-xs font-semibold">
              <button
                onClick={() => setLanguage('vi')}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${language === 'vi' ? 'bg-white text-blue-600 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'}`}
              >
                🇻🇳 VI
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${language === 'en' ? 'bg-white text-blue-600 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'}`}
              >
                🇬🇧 EN
              </button>
            </div>

            {/* Notification bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(v => !v)}
                className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-white/80 rounded-xl transition-all border border-transparent hover:border-slate-200/60 shadow-xs relative"
              >
                <Bell className="w-4.5 h-4.5 stroke-[2]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-3 w-[360px] bg-white border border-[#E5E7EB] rounded-2xl shadow-xl overflow-hidden z-50 animate-slide-up">
                  <div className="p-4 border-b border-[#F1F5F9] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4.5 h-4.5 text-slate-400 stroke-[2]" />
                      <span className="text-sm font-semibold text-slate-900">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-2.5 py-0.5 bg-red-50 text-red-600 rounded-full text-xs font-bold">{unreadCount}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <button
                          onClick={() => markAllReadMutation.mutate()}
                          className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                        >
                          Mark all read
                        </button>
                      )}
                      <button onClick={() => setNotifOpen(false)} className="p-1 hover:bg-surface-100 rounded">
                        <X className="w-3.5 h-3.5 text-surface-400 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-y-auto max-h-80 divide-y divide-[#F1F5F9]">
                    {notifications.length > 0 ? notifications.map((n: any) => (
                      <div key={n.id} className={`p-4 flex gap-3 hover:bg-surface-50 transition-colors ${!n.isRead ? 'bg-primary-50/40' : ''}`}>
                        <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!n.isRead ? 'bg-primary-500' : 'bg-transparent'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 line-clamp-1">{n.title}</p>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{n.message}</p>
                        </div>
                        {!n.isRead && (
                          <button
                            onClick={() => markReadMutation.mutate(n.id)}
                            className="p-1 hover:bg-primary-100 rounded shrink-0 self-start mt-1"
                            title="Mark as read"
                          >
                            <Check className="w-3.5 h-3.5 text-primary-600 stroke-[2.5]" />
                          </button>
                        )}
                      </div>
                    )) : (
                      <div className="p-10 text-center">
                        <Inbox className="w-8 h-8 text-surface-300 mx-auto mb-2" />
                        <p className="text-sm text-surface-500">No notifications</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile info & Avatar */}
            <Link to="/profile" className="flex items-center gap-3 ml-1 pl-4 border-l border-default">
              <Avatar name={user?.fullName} src={user?.avatar} size="md" />
              <div className="hidden lg:block min-w-0">
                <p className="text-sm font-bold text-slate-900 leading-none truncate max-w-[120px]">{user?.fullName}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">{user?.roles?.[0] || 'User'}</p>
              </div>
            </Link>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="crm-main">
          <div className="crm-page animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
