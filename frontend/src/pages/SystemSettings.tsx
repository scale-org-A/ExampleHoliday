import React from 'react'
import { Settings, ShieldCheck, Mail, Database, Server, Cpu, HardDrive, Globe } from 'lucide-react'

export default function SystemSettings() {
  const sections = [
    {
      icon: <Database className="w-5 h-5 text-blue-600" />,
      iconBg: 'bg-blue-50',
      title: 'Database Engine',
      subtitle: 'Core database configuration',
      items: [
        { label: 'Database Engine', value: 'InnoDB (MySQL 8)' },
        { label: 'Hikari Connection Pool', value: '20 Max Active Pools' },
        { label: 'Flyway Migrations', value: 'Enabled (Validate mode)' },
        { label: 'Query Timeout', value: '30 seconds' },
      ]
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      title: 'Security Thresholds',
      subtitle: 'Authentication and access control',
      items: [
        { label: 'Max Failed Logins', value: '5 Attempts (BR-001)' },
        { label: 'Account Lock Duration', value: '15 Minutes (BR-001)' },
        { label: 'Authentication Scheme', value: 'Stateless JWT + BCrypt' },
        { label: 'Token Expiry', value: '24 Hours' },
      ]
    },
    {
      icon: <Mail className="w-5 h-5 text-purple-600" />,
      iconBg: 'bg-purple-50',
      title: 'Email Configuration',
      subtitle: 'SMTP and notification settings',
      items: [
        { label: 'SMTP Provider', value: 'Gmail SMTP' },
        { label: 'Port', value: '587 (TLS)' },
        { label: 'Sender Name', value: 'Enterprise CRM' },
        { label: 'Rate Limit', value: '100 emails/hour' },
      ]
    },
    {
      icon: <Server className="w-5 h-5 text-amber-600" />,
      iconBg: 'bg-amber-50',
      title: 'Application Server',
      subtitle: 'Runtime and performance settings',
      items: [
        { label: 'Framework', value: 'Spring Boot 3.x' },
        { label: 'JVM Version', value: 'Java 17 (LTS)' },
        { label: 'Max Threads', value: '200 (Tomcat)' },
        { label: 'Cache Provider', value: 'Caffeine (L1)' },
      ]
    },
  ]

  return (
    <div className="crm-page animate-fade-in max-w-5xl">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-500 flex items-center justify-center shadow-lg shadow-slate-200">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
          <p className="text-sm text-slate-500">Configure global parameters and security thresholds</p>
        </div>
      </div>

      {/* Info Banner */}
      <div className="crm-card p-4 border border-blue-100 bg-blue-50/50 flex items-center gap-3">
        <Globe className="w-5 h-5 text-blue-500 shrink-0" />
        <p className="text-sm text-blue-700">These settings are read-only and configured via environment variables and application properties files.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div key={section.title} className="crm-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-10 h-10 rounded-xl ${section.iconBg} flex items-center justify-center`}>
                {section.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{section.title}</h4>
                <p className="text-xs text-slate-400">{section.subtitle}</p>
              </div>
            </div>
            <div className="space-y-3">
              {section.items.map((item, i) => (
                <div key={i} className={`flex justify-between items-center py-2.5 ${i < section.items.length - 1 ? 'border-b border-slate-100' : ''}`}>
                  <span className="text-sm text-slate-500">{item.label}</span>
                  <span className="text-sm font-semibold text-slate-800 text-right max-w-[60%]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
