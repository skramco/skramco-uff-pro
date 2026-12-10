import Image from "next/image"
import Link from "next/link"
import { getProduct, type ProductListing } from "@/content/products"

export function ProductCard({ product, priority = false }: { product: ProductListing; priority?: boolean }) {
  const detail = getProduct(product.slug)
  const detailHref = detail?.href ?? "/products"
  const references = detail?.references ?? []

  return (
    <article id={product.slug} className="panel flex h-full flex-col overflow-hidden">
      <Link href={detailHref} className="aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={960}
          height={600}
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="h-full w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-ink">
          <Link href={detailHref} className="hover:text-accent duration-150">
            {product.name}
          </Link>
        </h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink">
          {product.offerings.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">{product.summary}</p>
        {product.slug === "non-qm" ? (
          <p className="mt-3">
            <Link href="/calculators/non-qm/core/blended-income" className="text-sm font-medium text-accent hover:underline">
              Blended income calculator
            </Link>
          </p>
        ) : null}
        {references.length > 0 ? (
          <div className="mt-4">
            <p className="caption">References</p>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {references.map((reference) => (
                <li key={reference.href}>
                  <Link href={reference.href} className="text-sm font-medium text-accent hover:underline duration-150">
                    {reference.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {product.matrices.length > 0 ? (
          <div id={`${product.slug}-matrices`} className="mt-4 border-t border-hairline pt-4">
            <p className="caption">Matrices</p>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {product.matrices.map((matrix) => {
                const isPdf = matrix.href.endsWith(".pdf")
                return (
                  <li key={matrix.href}>
                    <a
                      href={matrix.href}
                      target={isPdf ? "_blank" : undefined}
                      rel={isPdf ? "noopener noreferrer" : undefined}
                      className="text-sm font-medium text-accent hover:underline duration-150"
                    >
                      {matrix.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  )
}
