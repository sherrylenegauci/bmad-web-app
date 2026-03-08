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

const SLUG_PATTERN = /^[a-z0-9-]+$/;
const MAX_SLUG_LENGTH = 128;

function isValidType(type: string): type is ProductType {
  return VALID_TYPES.includes(type as ProductType);
}

function isValidSlug(slug: string): boolean {
  return slug.length > 0 && slug.length <= MAX_SLUG_LENGTH && SLUG_PATTERN.test(slug);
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
        "Invalid product type. Must be \"coffee\" or \"vinyl\"."
      ),
      { status: 400 }
    );
  }

  if (!isValidSlug(slug)) {
    return NextResponse.json(
      errorResponse(ERROR_CODES.VALIDATION_ERROR, "Invalid product slug."),
      { status: 400 }
    );
  }

  try {
    const stockLevel = await getStockLevel(type, slug);

    if (stockLevel === null) {
      return NextResponse.json(
        errorResponse(ERROR_CODES.NOT_FOUND, "Product not found."),
        { status: 404 }
      );
    }

    return NextResponse.json(
      successResponse({ stock_level: stockLevel }),
      { headers: { "Cache-Control": "no-store, max-age=0" } }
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
