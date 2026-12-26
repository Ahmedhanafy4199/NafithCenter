import type { GoogleReviewsSummary, ReviewItem } from "@/types";
import { googleReviewsSnapshotMeta, reviews as snapshotReviews } from "@/data/reviews";

/**
 * Revalidation interval for live Google Places API reviews (6 hours).
 * Ensures rating, review count, and top reviews stay updated automatically via ISR.
 */
export const GOOGLE_REVIEWS_REVALIDATE_SECONDS = 21600;

const PLACE_SEARCH_QUERY = "مركز نافذ للحجامة 2437 شارع زهير بن قيس الشعلة الدمام";
const PLACE_LOCATION = { latitude: 26.3658688, longitude: 50.0772081 };

type GooglePlaceReview = {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
};

type GooglePlaceDetailsResponse = {
  id?: string;
  rating?: number;
  userRatingCount?: number;
  reviews?: GooglePlaceReview[];
};

function sortByHighestRating(list: ReviewItem[]): ReviewItem[] {
  return [...list].sort((a, b) => {
    const ratingDiff = (b.rating ?? 0) - (a.rating ?? 0);
    if (ratingDiff !== 0) return ratingDiff;

    const likesDiff = (b.likesCount ?? 0) - (a.likesCount ?? 0);
    if (likesDiff !== 0) return likesDiff;

    // Prefer more detailed written reviews among identical top ratings
    const lengthA = a.comment.trim().length >= 40 ? 1 : 0;
    const lengthB = b.comment.trim().length >= 40 ? 1 : 0;
    if (lengthB !== lengthA) return lengthB - lengthA;

    return b.comment.length - a.comment.length;
  });
}

async function resolvePlaceId(apiKey: string): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID?.trim()) {
    return process.env.GOOGLE_PLACE_ID.trim();
  }

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName",
      },
      body: JSON.stringify({
        textQuery: PLACE_SEARCH_QUERY,
        languageCode: "ar",
        maxResultCount: 1,
        locationBias: {
          circle: {
            center: PLACE_LOCATION,
            radius: 500,
          },
        },
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { places?: { id?: string }[] };
    return data.places?.[0]?.id ?? null;
  } catch {
    return null;
  }
}

function mapGoogleReview(review: GooglePlaceReview, index: number): ReviewItem | null {
  const comment =
    review.originalText?.text?.trim() || review.text?.text?.trim() || "";
  const rating = typeof review.rating === "number" ? review.rating : null;

  if (!comment || rating === null) return null;

  return {
    id: review.name || `google-live-${index}`,
    reviewerName: review.authorAttribution?.displayName?.trim() || "مراجع عبر Google",
    rating,
    dateLabel: review.relativePublishTimeDescription?.trim() || "Google Maps",
    comment,
    source: "google",
    isPlaceholder: false,
  };
}

/**
 * Returns the latest Google Maps reviews sorted by highest rating first.
 *
 * - If `GOOGLE_PLACES_API_KEY` is configured, fetches live data from Google Places API (New)
 *   and caches it via Next.js ISR (every 6 hours), merging live reviews ahead of the verified snapshot.
 * - Otherwise, returns the verified Google Maps snapshot from `src/data/reviews.ts`.
 */
export async function getGoogleReviewsSummary(): Promise<GoogleReviewsSummary> {
  const fallback: GoogleReviewsSummary = {
    rating: googleReviewsSnapshotMeta.rating,
    totalReviews: googleReviewsSnapshotMeta.totalReviews,
    lastSyncedAt: googleReviewsSnapshotMeta.lastSyncedAt,
    isLiveApi: false,
    breakdown: googleReviewsSnapshotMeta.breakdown,
    reviews: sortByHighestRating(snapshotReviews),
  };

  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey) {
    return fallback;
  }

  try {
    const placeId = await resolvePlaceId(apiKey);
    if (!placeId) return fallback;

    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=ar`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "id,rating,userRatingCount,reviews",
        },
        next: { revalidate: GOOGLE_REVIEWS_REVALIDATE_SECONDS },
      }
    );

    if (!res.ok) return fallback;

    const data = (await res.json()) as GooglePlaceDetailsResponse;
    const liveMapped = (data.reviews ?? [])
      .map(mapGoogleReview)
      .filter((item): item is ReviewItem => item !== null)
      .filter((item) => (item.rating ?? 0) >= 4);

    // Keep unique reviews by reviewer + text prefix so live API reviews sit first alongside verified snapshot
    const seen = new Set<string>();
    const combined: ReviewItem[] = [];
    for (const item of [...sortByHighestRating(liveMapped), ...fallback.reviews]) {
      const key = `${item.reviewerName.toLowerCase()}::${item.comment.slice(0, 32)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(item);
    }

    return {
      rating:
        typeof data.rating === "number" ? Number(data.rating.toFixed(1)) : fallback.rating,
      totalReviews:
        typeof data.userRatingCount === "number"
          ? data.userRatingCount
          : fallback.totalReviews,
      lastSyncedAt: new Date().toISOString().slice(0, 10),
      isLiveApi: true,
      breakdown: fallback.breakdown,
      reviews: sortByHighestRating(combined),
    };
  } catch {
    return fallback;
  }
}
