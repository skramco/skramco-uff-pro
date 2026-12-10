import type { ReactNode } from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Medical Professional Home Loan | UFF Wholesale",
  description:
    "Wholesale Medical Professional home loan for eligible physicians and listed medical professionals. Primary residence, purchase and rate/term refinance, manual underwrite. United Fidelity Funding.",
  path: "/loan-products/medical-professional",
})

export default function MedicalProfessionalLayout({ children }: { children: ReactNode }) {
  return children
}
