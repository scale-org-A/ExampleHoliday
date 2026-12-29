import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { campaignService, leadService } from '../services/services'
import { Campaign, Lead } from '../types'
import { ArrowLeft, Calendar, PiggyBank, BarChart3, TrendingUp, Megaphone, Users, UserCheck } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>()

  const { data: campaignResp, isLoading: isCampaignLoading } = useQuery({
    queryKey: ['campaign', id],
    queryFn: () => campaignService.getCampaign(Number(id)),
    enabled: !!id
  })

  const { data: leadsResp } = useQuery({
    queryKey: ['leads-by-campaign', id],
    queryFn: () => leadService.listLeads({ campaignId: Number(id) }),
    enabled: !!id
  })

  const c: Campaign = campaignResp?.data
  const leads: Lead[] = leadsResp?.data?.content || []

  if (isCampaignLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-4xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!c) {
    return (
      <div className="crm-page max-w-4xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Campaign not found</p>
          <Link to="/campaigns" className="mt-4 inline-block btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    )
  }

  const roi = c.budget && c.expectedRevenue ? ((c.expectedRevenue - c.budget) / c.budget) * 100 : 0

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <Link to="/campaigns" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Back to Campaigns
      </Link>

      <Card className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{c.name}</h3>
              <p className="text-xs text-slate-400">Type: {c.type} Marketing Program</p>
            </div>
          </div>
          <Badge variant={statusBadgeVariant(c.status)} dot>{c.status}</Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] font-semibold text-slate-450 uppercase tracking-wider block">Allocated Budget</span>
            <div className="flex items-center gap-1.5 text-base font-bold text-slate-800">
              <PiggyBank className="w-4 h-4 text-emerald-500 shrink-0" />
              ${c.budget?.toLocaleString() || '0'}
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] font-semibold text-slate-450 uppercase tracking-wider block">Expected Revenue</span>
            <div className="flex items-center gap-1.5 text-base font-bold text-slate-800">
              <BarChart3 className="w-4 h-4 text-blue-500 shrink-0" />
              ${c.expectedRevenue?.toLocaleString() || '0'}
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] font-semibold text-slate-450 uppercase tracking-wider block">Actual Cost</span>
            <div className="flex items-center gap-1.5 text-base font-bold text-slate-800">
              <BarChart3 className="w-4 h-4 text-rose-500 shrink-0" />
              ${c.actualCost?.toLocaleString() || '0'}
            </div>
          </div>

          <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50 space-y-1">
            <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block">Projected ROI</span>
            <div className="flex items-center gap-1.5 text-base font-bold text-blue-700">
              <TrendingUp className="w-4 h-4 text-blue-500 shrink-0" />
              {roi.toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1">
            <span className="text-slate-450 text-xs font-semibold block">Duration Timeline</span>
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <Calendar className="w-4 h-4 text-slate-405 shrink-0" />
              {c.startDate ? new Date(c.startDate).toLocaleDateString() : 'N/A'} to {c.endDate ? new Date(c.endDate).toLocaleDateString() : 'N/A'}
            </div>
          </div>
        </div>

        {c.description && (
          <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Campaign Description</span>
            <p className="text-xs text-slate-600 whitespace-pre-wrap">{c.description}</p>
          </div>
        )}

        {/* Associated Leads section */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-indigo-500" />
            Generated Sales Leads ({leads.length})
          </h4>

          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            {leads.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-400">No leads linked to this campaign yet</div>
            ) : (
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Lead Name</th>
                    <th>Company</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th className="text-right">Profile</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map(lead => (
                    <tr key={lead.id}>
                      <td><p className="font-semibold text-slate-800 text-sm">{lead.firstName} {lead.lastName}</p></td>
                      <td><p className="text-sm text-slate-600">{lead.company || 'N/A'}</p></td>
                      <td><span className="text-xs text-slate-500">{lead.email}</span></td>
                      <td>
                        <Badge variant={statusBadgeVariant(lead.status)} dot>
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="text-right">
                        <Link to={`/leads/${lead.id}`}>
                          <button className="btn btn-sm btn-secondary gap-1.5">
                            <UserCheck className="w-3.5 h-3.5" />
                            View
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
