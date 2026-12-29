import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { opportunityService } from '../services/services'
import { Opportunity } from '../types'
import { Columns, Briefcase, Plus, Landmark, DollarSign, BarChart3 } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'

const STAGES = [
  { id: 'PROSPECTING', title: 'Prospecting', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  { id: 'QUALIFICATION', title: 'Qualification', color: 'bg-blue-50 text-blue-700 border-blue-100' },
  { id: 'PROPOSAL', title: 'Proposal', color: 'bg-amber-50 text-amber-700 border-amber-100' },
  { id: 'NEGOTIATION', title: 'Negotiation', color: 'bg-purple-50 text-purple-700 border-purple-100' },
  { id: 'CLOSED_WON', title: 'Closed Won', color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  { id: 'CLOSED_LOST', title: 'Closed Lost', color: 'bg-red-50 text-red-700 border-red-100' }
]

export default function OpportunityKanban() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['opportunities'],
    queryFn: () => opportunityService.listOpportunities()
  })

  const opportunities: Opportunity[] = response?.data?.content || []

  const handleDragStart = (e: React.DragEvent, id: number) => {
    e.dataTransfer.setData('opportunityId', id.toString())
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = async (e: React.DragEvent, targetStage: string) => {
    e.preventDefault()
    const oppIdStr = e.dataTransfer.getData('opportunityId')
    if (!oppIdStr) return

    const oppId = parseInt(oppIdStr, 10)
    const opp = opportunities.find(o => o.id === oppId)
    if (!opp) return

    if (opp.stage === targetStage) return

    try {
      await opportunityService.updateOpportunityStage(oppId, targetStage)
      addToast('Opportunity stage updated successfully', 'success')
      queryClient.invalidateQueries({ queryKey: ['opportunities'] })
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err.message || 'Failed to update opportunity stage'
      addToast(errMsg, 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-full">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-200">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Sales Pipeline</h1>
            <p className="text-sm text-slate-500">Drag and drop opportunities to transition stages</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/opportunities/create')}
          className="btn btn-primary gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Opportunity
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="crm-card h-80 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-6 select-none no-scrollbar">
          {STAGES.map(s => {
            const list = opportunities.filter(opp => opp.stage === s.id)
            const totalVal = list.reduce((sum, item) => sum + item.amount, 0)
            return (
              <div
                key={s.id}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, s.id)}
                className="min-w-[280px] max-w-[280px] bg-slate-50/50 border border-slate-200/60 rounded-[24px] p-4 flex flex-col space-y-4 h-[calc(100vh-250px)]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-slate-800">{s.title}</h4>
                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      {totalVal.toLocaleString()}
                    </span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${s.color}`}>
                    {list.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="flex-1 space-y-3 overflow-y-auto pr-1 no-scrollbar min-h-[150px]">
                  {list.map(opp => (
                    <div
                      key={opp.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, opp.id)}
                      onClick={() => navigate(`/opportunities/${opp.id}`)}
                      className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 hover:shadow-md hover:border-slate-300 transition-all duration-200 cursor-pointer active:cursor-grabbing"
                    >
                      <h5 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug">{opp.name}</h5>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500 font-bold">${opp.amount.toLocaleString()}</span>
                        <span className="text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                          {opp.probability}%
                        </span>
                      </div>
                    </div>
                  ))}
                  {list.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
                      <span className="text-xs">Drag deal here</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
