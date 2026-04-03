import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group bg-surface-container-low p-5 flex flex-col hover:bg-surface-bright transition-colors duration-300 h-full"
      data-testid={`product-link-${product.handle}`}
    >
      <div className="flex flex-col h-full" data-testid={`product-wrapper-${product.handle}`}>
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="full"
          isFeatured={isFeatured}
          data-testid={`product-thumbnail-${product.handle}`}
        />

        <div className="flex justify-between items-start mb-2" data-testid={`product-info-${product.handle}`}>
          <div>
            <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#39393b]">
              {product.collection?.title || "Yello Solar"}
            </p>
            <h3 className="text-lg font-bold text-on-surface leading-tight" data-testid={`product-title-${product.handle}`}>
              {product.title}
            </h3>
          </div>
          <div className="text-right flex flex-col items-end" data-testid={`product-price-${product.handle}`}>
            <span className="text-[0.6875rem] font-bold uppercase text-[#39393b]">MSRP</span>
            <div className="text-lg font-bold text-primary">
              {cheapestPrice ? <PreviewPrice price={cheapestPrice} /> : "-"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 my-6">
          <div className="flex flex-col">
            <span className="text-[0.5rem] font-bold uppercase tracking-tighter text-[#39393b]">Efficiency</span>
            <span className="text-xs font-bold text-on-surface">
              {product.metadata?.efficiency ? String(product.metadata.efficiency) : "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[0.5rem] font-bold uppercase tracking-tighter text-[#39393b]">MPPT</span>
            <span className="text-xs font-bold text-on-surface">
              {product.metadata?.mppt ? String(product.metadata.mppt) : "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[0.5rem] font-bold uppercase tracking-tighter text-[#39393b]">IP Rating</span>
            <span className="text-xs font-bold text-on-surface">
              {product.metadata?.ip_rating ? String(product.metadata.ip_rating) : "N/A"}
            </span>
          </div>
        </div>

        <button className="mt-auto w-full kinetic-gradient py-3 text-on-primary-container text-[0.6875rem] font-bold uppercase tracking-widest rounded-lg active:scale-95 transition-transform pointer-events-none">
          Add to Project
        </button>
      </div>
    </LocalizedClientLink>
  )
}
