import { Container, clx } from "@medusajs/ui"
import Image from "next/image"
import React from "react"

import PlaceholderImage from "@modules/common/icons/placeholder-image"

type ThumbnailProps = {
  thumbnail?: string | null
  // TODO: Fix image typings
  images?: any[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  className?: string
  "data-testid"?: string
}

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured,
  className,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url

  return (
    <div
      className={clx(
        "relative h-48 mb-6 overflow-hidden bg-surface-container-high",
        className,
      )}
      data-testid={dataTestid}
    >
      <ImageOrPlaceholder image={initialImage} size={size} />

      {/* Mock Tag for visual completeness per HTML reference */}
      <div className="absolute top-3 left-3 bg-surface-container-lowest px-2 py-1 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full kinetic-gradient shadow-[0_0_8px_rgba(255,102,0,0.5)]"></div>
        <span className="text-[0.6rem] font-bold uppercase tracking-widest text-[#e5e1e4]">In Stock</span>
      </div>
    </div>
  )
}

const ImageOrPlaceholder = ({
  image,
  size,
}: Pick<ThumbnailProps, "size"> & { image?: string }) => {
  return image ? (
    <Image
      src={image}
      alt="Thumbnail"
      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-500 absolute inset-0 object-center"
      draggable={false}
      quality={50}
      sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
      fill
    />
  ) : (
    <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-surface-container-highest opacity-40">
      <span className="material-symbols-outlined text-4xl text-outline">settings_input_component</span>
    </div>
  )
}

export default Thumbnail
