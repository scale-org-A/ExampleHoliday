import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { opportunityService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { ArrowLeft, Edit3, Trash2, Landmark, Percent, Calendar, Briefcase, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Avatar } from '../components/ui/Avatar'

const STAGES = ['PROSPECTING', 'QUALIFICATION', 'PROPOSAL', 'NEGOTIATION', 'CLOSED_WON', 'CLOSED_LOST']

export default function OpportunityDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: response, isLoading } = useQuery({
    queryKey: ['opportunity', id],
    queryFn: () => opportunityService.getOpportunity(Number(id))
  })

  const opp = response?.data

  const handleStageChange = async (newStage: string) => {
    if (!opp) return
    if ((opp.stage === 'CLOSED_WON' || opp.stage === 'CLOSED_LOST') && newStage !== opp.stage) {
      if (!window.confirm('This deal is closed. Are you sure you want to change its stage?')) {
        return
      }
    }

    try {
      let probability = opp.probability
      if (newStage === 'PROSPECTING') probability = 10
      else if (newStage === 'QUALIFICATION') probability = 30
      else if (newStage === 'PROPOSAL') probability = 50
      else if (newStage === 'NEGOTIATION') probability = 80
      else if (newStage === 'CLOSED_WON') probability = 100
      else if (newStage === 'CLOSED_LOST') probability = 0

      await opportunityService.updateOpportunity(Number(id), {
        name: opp.name,
        customerId: opp.customerId,
        amount: opp.amount,
        probability,
        stage: newStage
      })
      queryClient.invalidateQueries({ queryKey: ['opportunity', id] })
      useToastStore.getState().addToast(`Stage updated to ${newStage.replace('_', ' ')}!`, 'success')
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to update stage', 'error')
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this opportunity?')) {
      try {
        await opportunityService.deleteOpportunity(Number(id))
        useToastStore.getState().addToast('Opportunity deleted successfully!', 'success')
        navigate('/opportunities')
      } catch (err: any) {
        useToastStore.getState().addToast(err?.message || 'Failed to delete opportunity', 'error')
      }
    }
  }

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-4xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-4 bg-slate-100 rounded w-1/4" />
          <div className="h-20 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!opp) {
    return (
      <div className="crm-page max-w-4xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Opportunity not found</p>
          <Link to="/opportunities" className="mt-4 inline-block btn btn-secondary">
            Back to Pipeline
          </Link>
        </div>
      </div>
    )
  }

  const weightedForecast = (opp.amount * opp.probability) / 100

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <div className="flex items-center justify-between">
        <Link to="/opportunities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Pipeline
        </Link>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => navigate(`/opportunities/${opp.id}/edit`)}
            variant="secondary"
            icon={<Edit3 className="w-4 h-4" />}
          >
            Edit Deal
          </Button>
          <Button
            onClick={handleDelete}
            variant="danger"
            icon={<Trash2 className="w-4 h-4" />}
          >
            Delete Deal
          </Button>
        </div>
      </div>

      <Card className="space-y-6">
        <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 leading-tight">{opp.name}</h1>
            <span className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
              <Briefcase className="w-4 h-4 text-slate-400" />
              Customer: <span className="font-semibold text-blue-600">{opp.customerName || `Customer #${opp.customerId}`}</span>
            </span>
          </div>
          <div className="flex gap-4">
            <div className="text-left bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100">
              <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Estimated Amount</span>
              <span className="text-base font-bold text-slate-900">${opp.amount.toLocaleString()}</span>
            </div>
            <div className="text-left bg-blue-50/50 px-4 py-2.5 rounded-2xl border border-blue-100">
              <span className="block text-[9px] font-bold text-blue-600 uppercase tracking-wider">Weighted Forecast</span>
              <span className="text-base font-bold text-blue-700">${weightedForecast.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Visual Stage Progress Indicators */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pipeline Stage</h4>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {STAGES.map((s, idx) => {
              const isActive = opp.stage === s
              const isPassed = STAGES.indexOf(opp.stage) >= idx
              return (
                <button
                  key={s}
                  onClick={() => handleStageChange(s)}
                  className={`px-3 py-2.5 rounded-xl border text-[10px] font-bold uppercase transition-all text-center flex flex-col items-center justify-center gap-1 ${
                    isActive
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                      : isPassed
                      ? 'bg-blue-50/50 border-blue-100 text-blue-600'
                      : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <span className="truncate w-full">{s.replace('_', ' ')}</span>
                  {isActive && <CheckCircle className="w-3.5 h-3.5 text-white shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600 border-t border-slate-100 pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Deal Value</span>
              <span className="text-sm font-semibold text-slate-800">${opp.amount.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Win Probability</span>
              <span className="text-sm font-semibold text-blue-600">{opp.probability}%</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimated Close Date</span>
              <span className="text-sm font-semibold text-slate-800">{opp.closeDate ? new Date(opp.closeDate).toLocaleDateString() : 'TBD'}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
