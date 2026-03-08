import { NextResponse } from "next/server";
import { getStockLevel } from "@/lib/cache/stock";
import {
  successResponse,
  errorResponse,
  ERROR_CODES,
} from "@/lib/utils/api-response";

export const dynamic = "force-dynamic";

const VALID_TYPES = ["coffee", "vinyl"] as const;
type ProductType = (typeof VALID_TYPES)[number];

function isValidType(type: string): type is ProductType {
  return VALID_TYPES.includes(type as ProductType);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ type: string; slug: string }> }
) {
  const { type, slug } = await params;

  if (!isValidType(type)) {
    return NextResponse.json(
      errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        `Invalid product type: ${type}. Must be "coffee" or "vinyl".`
      ),
      { status: 400 }
    );
  }

  try {
    const stockLevel = await getStockLevel(type, slug);

    if (stockLevel === null) {
      return NextResponse.json(
        errorResponse(ERROR_CODES.NOT_FOUND, `Product not found: ${slug}`),
        { status: 404 }
      );
    }

    return NextResponse.json(
      successResponse({ stock_level: stockLevel })
    );
  } catch {
    return NextResponse.json(
      errorResponse(
        ERROR_CODES.INTERNAL_ERROR,
        "Failed to fetch stock level"
      ),
      { status: 500 }
    );
  }
}
