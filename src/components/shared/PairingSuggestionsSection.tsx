import {
  getPairingsForCoffee,
  getPairingsForVinyl,
} from "@/lib/queries/pairings"
import { PairingSuggestionCard } from "@/components/shared/PairingSuggestionCard"

interface PairingSuggestionsSectionProps {
  productId: string
  productType: "coffee" | "vinyl"
}

export async function PairingSuggestionsSection({
  productId,
  productType,
}: PairingSuggestionsSectionProps) {
  const pairings =
    productType === "coffee"
      ? await getPairingsForCoffee(productId)
      : await getPairingsForVinyl(productId)

  if (pairings.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="pairing-suggestions-heading" className="mt-10">
      <h2
        id="pairing-suggestions-heading"
        className="text-lg font-semibold tracking-tight"
      >
        Pairs well with
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {pairings.map((pairing) => (
          <PairingSuggestionCard
            key={pairing.pairingId}
            productType={pairing.product.type}
            name={pairing.product.name}
            slug={pairing.product.slug}
            attribute={pairing.product.attribute}
            price={pairing.product.price}
            moodName={pairing.moodName}
            moodColour={pairing.moodColour}
          />
        ))}
      </div>
    </section>
  )
}
