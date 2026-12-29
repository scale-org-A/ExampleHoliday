import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { quotationService } from '../services/services'
import { Quotation } from '../types'
import { ArrowLeft, Calendar, User, FileText, Landmark, FileCheck } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'

export default function QuotationDetail() {
  const { id } = useParams<{ id: string }>()

  const { data: response, isLoading } = useQuery({
    queryKey: ['quotation', id],
    queryFn: () => quotationService.getQuotation(Number(id)),
    enabled: !!id
  })

  const q: Quotation = response?.data

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-4xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!q) {
    return (
      <div className="crm-page max-w-4xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Quotation not found</p>
          <Link to="/quotations" className="mt-4 inline-block btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <Link to="/quotations" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Back to Quotations
      </Link>

      <Card className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{q.title}</h3>
              <p className="text-xs text-slate-400">Quotation Number: {q.quotationNumber}</p>
            </div>
          </div>
          <Badge variant={statusBadgeVariant(q.status)} dot>{q.status}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Customer Information</span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold">
              <Landmark className="w-4 h-4 text-slate-400 shrink-0" />
              {q.customerName || 'N/A'}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Valid Until</span>
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              {q.validUntil ? new Date(q.validUntil).toLocaleDateString() : 'N/A'}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Owner / Representative</span>
            <div className="flex items-center gap-2 text-slate-700">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              {q.ownerName || 'N/A'}
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Line Items</h4>
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Product/Service</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Discount</th>
                  <th className="text-right">Total Price</th>
                </tr>
              </thead>
              <tbody>
                {q.items && q.items.length > 0 ? q.items.map(item => (
                  <tr key={item.id}>
                    <td><p className="font-semibold text-slate-900 text-sm">{item.productName}</p></td>
                    <td>{item.quantity}</td>
                    <td>${item.unitPrice.toLocaleString()}</td>
                    <td>{item.discount ? <span className="text-red-500">-${item.discount.toLocaleString()}</span> : '$0'}</td>
                    <td className="text-right font-bold text-slate-900">${item.totalPrice.toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-400">No items specified for this quotation</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <div className="w-72 bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-800">${q.totalAmount?.toLocaleString() || '0'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Discount Amount:</span>
              <span className="text-red-500 font-semibold">-${q.discountAmount?.toLocaleString() || '0'}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span>Tax Amount:</span>
              <span className="text-slate-800 font-semibold">+${q.taxAmount?.toLocaleString() || '0'}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold pt-1.5 text-slate-900">
              <span>Final Total:</span>
              <span className="text-blue-600">${q.finalAmount?.toLocaleString() || '0'}</span>
            </div>
          </div>
        </div>

        {q.notes && (
          <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Additional Terms & Notes</span>
            <p className="text-xs text-slate-600 whitespace-pre-wrap">{q.notes}</p>
          </div>
        )}
      </Card>
    </div>
  )
}
