import Link from "next/link"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { PageHero } from "@/components/page-hero"
import { ProPortalCTA } from "@/components/pro-portal-cta"
import { Button } from "@/components/ui/button"
import { PROFESSIONAL_USE_NOTICE } from "@/content/disclosures"
import {
  medicalProfessional,
  medicalProfessionalEligible,
  medicalProfessionalGlance,
  medicalProfessionalGuidelines,
  medicalProfessionalHighlights,
  medicalProfessionalMatrix,
} from "@/content/products/medical-professional"
import { PRO_PORTAL_LOGIN_URL } from "@/lib/pro-portal-url"

export default function MedicalProfessionalPage() {
  return (
    <div>
      <div className="container mx-auto px-4">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Loan products", href: "/products" },
            { label: "Medical Professional" },
          ]}
        />
      </div>

      <PageHero
        eyebrow="Loan products"
        title="Medical Professional Home Loan"
        image={{ src: medicalProfessional.image.src, alt: medicalProfessional.image.alt }}
        actions={
          <>
            <Button asChild>
              <a href={medicalProfessionalMatrix.href} target="_blank" rel="noopener noreferrer">
                Download the matrix
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={PRO_PORTAL_LOGIN_URL} target="_blank" rel="noopener noreferrer">
                Price in PRO Portal
              </a>
            </Button>
          </>
        }
      >
        <p>
          Up to 100% LTV, loans to $2,000,000, no mortgage insurance on LTVs of 90.01% and above. Primary residence,
          purchase and rate/term refinance.
        </p>
      </PageHero>

      <section className="section-pad">
        <div className="container mx-auto space-y-12 px-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">At a glance</h2>
            <p className="prose-body mt-2 max-w-[68ch] text-sm">
              Primary residence, 1-unit, purchase and rate/term refinance. Fixed terms of 15, 20, 25, and 30 years.
              Minimum LTV is 90.01%.
            </p>
            <div className="mt-4 overflow-x-auto rounded-card border border-hairline">
              <table className="w-full min-w-[32rem] border-collapse text-sm">
                <thead className="bg-uff-ink text-white">
                  <tr>
                    <th className="border-b border-hairline px-4 py-3 text-left">Min FICO</th>
                    <th className="border-b border-hairline px-4 py-3 text-left">Max LTV</th>
                    <th className="border-b border-hairline px-4 py-3 text-left">Max loan amount</th>
                  </tr>
                </thead>
                <tbody>
                  {medicalProfessionalGlance.map((row) => (
                    <tr key={`${row.fico}-${row.maxLtv}-${row.maxLoan}`} className="hover:bg-muted">
                      <td className="border-b border-hairline px-4 py-2 text-ink">{row.fico}</td>
                      <td className="border-b border-hairline px-4 py-2 text-ink">{row.maxLtv}</td>
                      <td className="border-b border-hairline px-4 py-2 text-ink">{row.maxLoan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Who qualifies</h2>
            <ul className="mt-4 max-w-[75ch] list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink">
              {medicalProfessionalEligible.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="prose-body mt-4 max-w-[75ch] text-sm">
              ITIN and foreign national borrowers are not eligible for this program. ITIN borrowers can use{" "}
              <Link href="/products#non-qm" className="font-medium text-accent hover:underline">
                Non-QM
              </Link>
              , and foreign national borrowers can use{" "}
              <Link href="/products#investor" className="font-medium text-accent hover:underline">
                DSCR
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Program highlights for brokers</h2>
            <ul className="mt-4 max-w-[75ch] list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink">
              {medicalProfessionalHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Key guidelines</h2>
            <dl className="mt-4 max-w-[75ch] space-y-4">
              {medicalProfessionalGuidelines.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold text-ink">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-muted">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel max-w-[40rem] p-6">
            <p className="caption">Matrix</p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">Medical Professional program matrix</h2>
            <p className="mt-2 text-sm text-ink-muted">
              PDF · {medicalProfessionalMatrix.fileSize} · Effective {medicalProfessionalMatrix.lastUpdated}
            </p>
            <Button asChild className="mt-4">
              <a href={medicalProfessionalMatrix.href} target="_blank" rel="noopener noreferrer">
                Download the matrix
              </a>
            </Button>
          </div>

          <ProPortalCTA />

          <div className="max-w-[75ch] space-y-2 text-xs leading-relaxed text-ink-muted">
            <p>{PROFESSIONAL_USE_NOTICE}</p>
            <p>
              This page summarizes the Medical Professional program matrix and does not replace it. Programs and
              guidelines can change. This is not a commitment to lend. All loans are subject to borrower and property
              qualifications.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
