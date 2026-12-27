import { useCallback } from 'react';
import { useLoad } from './useLoad';
import { deleteReview, listReviews, saveReview } from '../services/reviews';
import type { Review } from '../types';

export function useReviews(placeId: string) {
  const load = useCallback(() => listReviews(placeId), [placeId]);
  const { data: reviews, setData: setReviews, loading, error, reload } = useLoad<Review[]>(
    load, [], 'Yorumlar yüklenemedi.',
  );

  const save = async (review: Review) => {
    await saveReview(review);
    setReviews((list) => [review, ...list.filter((old) => old.id !== review.id)]);
  };
  const remove = async (id: string) => {
    await deleteReview(id);
    setReviews((list) => list.filter((old) => old.id !== id));
  };

  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;
  return { reviews, average, loading, error, reload, save, remove };
}
