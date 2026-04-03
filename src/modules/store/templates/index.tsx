import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="bg-surface-container-lowest text-on-surface font-body antialiased min-h-screen">
      <div className="flex pt-16 min-h-screen">
        <aside className="fixed left-0 h-full w-64 pt-10 bg-[#131315] border-r border-[#39393b]/15 z-40 hidden lg:block">
          <RefinementList sortBy={sort} />
        </aside>

        <main className="flex-1 lg:ml-64 p-8 bg-surface-container-lowest">
          <header className="mb-12 flex justify-between items-end">
            <div>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-[#FF6600]">
                Inventory Catalog
              </span>
              <h1 className="text-5xl font-black tracking-tighter text-[#e5e1e4] mt-2">
                HELIOS STOREFRONT
              </h1>
            </div>
            <div className="text-right">
              <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#39393b]">
                Displaying
              </span>
              <p className="text-xl font-bold text-[#e5e1e4]">Active Units</p>
            </div>
          </header>

          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
            />
          </Suspense>

          <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-1">
            <div className="bg-surface p-8 border-l-2 border-primary-container">
              <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#39393b]">Highest Efficiency</span>
              <p className="text-3xl font-black text-on-surface mt-2">99.1%</p>
              <p className="text-xs text-[#FF6600] mt-1 italic font-medium">Huawei SUN2000 Enterprise</p>
            </div>
            <div className="bg-surface p-8 border-l-2 border-[#FFCE00]">
              <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#39393b]">Average ROI</span>
              <p className="text-3xl font-black text-on-surface mt-2">3.4 Yrs</p>
              <p className="text-xs text-[#FF6600] mt-1 italic font-medium">Market Standard Analysis</p>
            </div>
            <div className="bg-surface p-8 border-l-2 border-[#FF0066]">
              <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#39393b]">Project Savings</span>
              <p className="text-3xl font-black text-on-surface mt-2">R$ 1.2M</p>
              <p className="text-xs text-[#FF6600] mt-1 italic font-medium">Aggregated Client Portfolio</p>
            </div>
          </section>
        </main>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <div className="glass-panel p-4 rounded-xl shadow-2xl border border-white/5 flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[0.6rem] font-bold uppercase tracking-widest text-primary">Current Project</span>
            <span className="text-sm font-bold">Solar Farm ALPHA-4</span>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <span className="text-[0.6rem] font-bold uppercase tracking-widest text-[#39393b]">Units</span>
              <span className="text-sm font-bold">Items</span>
            </div>
            <button className="bg-surface-bright p-2 rounded-lg hover:bg-primary-container transition-colors">
              <span className="material-symbols-outlined text-on-surface">arrow_forward_ios</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
