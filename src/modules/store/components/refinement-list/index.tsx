"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  search?: boolean
  'data-testid'?: string
}

const RefinementList = ({ sortBy, 'data-testid': dataTestId }: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    const query = createQueryString(name, value)
    router.push(`${pathname}?${query}`)
  }

  return (
    <div className="flex flex-col gap-2 p-6 h-full bg-[#131315]">
      <div className="mb-6">
        <h2 className="text-[#e5e1e4] font-['Inter'] text-[0.6875rem] font-bold uppercase tracking-widest">FILTER</h2>
        <p className="text-[#39393b] text-[0.6rem] font-bold tracking-tighter">TECHNICAL PARAMETERS</p>
      </div>

      <div className="space-y-6">
        {/* Sort Products mapping integrated into the sidebar */}
        <div className="space-y-3">
          <SortProducts sortBy={sortBy} setQueryParams={setQueryParams} data-testid={dataTestId} />
        </div>

        <div className="space-y-3">
          <label className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#FF6600]">Efficiency</label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("efficiency", e.target.checked ? "98" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> 98% +
            </label>
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("efficiency", e.target.checked ? "97.5" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> 97.5% - 98%
            </label>
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#FF6600]">Brand</label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("brand", e.target.checked ? "SAJ" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> SAJ Electric
            </label>
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("brand", e.target.checked ? "Sungrow" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> Sungrow
            </label>
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("brand", e.target.checked ? "Huawei" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> Huawei
            </label>
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#FF6600]">Mounting</label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("mounting", e.target.checked ? "wall" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> Wall Mount
            </label>
            <label className="flex items-center gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-on-surface">
              <input onChange={(e) => setQueryParams("mounting", e.target.checked ? "ground" : "")} className="rounded-sm bg-surface-container-high border-none text-primary-container focus:ring-0" type="checkbox" /> Ground Rack
            </label>
          </div>
        </div>
      </div>

      <nav className="mt-10 flex flex-col gap-1">
        <div className="flex items-center gap-3 p-3 text-[#FFCE00] bg-[#1b1b1d] rounded-lg cursor-pointer">
          <span className="material-symbols-outlined text-sm">bolt</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-widest">Efficiency</span>
        </div>
        <div className="flex items-center gap-3 p-3 text-[#39393b] hover:bg-[#1b1b1d] hover:text-[#e5e1e4] transition-all duration-300 rounded-lg cursor-pointer">
          <span className="material-symbols-outlined text-sm">electric_bolt</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-widest">Wattage</span>
        </div>
        <div className="flex items-center gap-3 p-3 text-[#39393b] hover:bg-[#1b1b1d] hover:text-[#e5e1e4] transition-all duration-300 rounded-lg cursor-pointer">
          <span className="material-symbols-outlined text-sm">factory</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-widest">Brand</span>
        </div>
      </nav>
    </div>
  )
}

export default RefinementList
