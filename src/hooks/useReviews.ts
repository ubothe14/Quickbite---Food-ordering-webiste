import { useState, useEffect } from "react";

export interface Review {
  itemId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export const useReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  // Load reviews from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("quickbite-reviews");
    if (saved) setReviews(JSON.parse(saved));
  }, []);

  // Save whenever reviews change
  useEffect(() => {
    localStorage.setItem("quickbite-reviews", JSON.stringify(reviews));
  }, [reviews]);

  // Add a new review
  const addReview = (itemId: string, rating: number, comment: string) => {
    const newReview: Review = {
      itemId,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [...prev, newReview]);
  };

  // Get all reviews for a given item
  const getReviewsForItem = (itemId: string) =>
    reviews.filter((r) => r.itemId === itemId);

  // Calculate average rating for item
  const getAverageRating = (itemId: string) => {
    const itemReviews = getReviewsForItem(itemId);
    if (itemReviews.length === 0) return 0;
    const total = itemReviews.reduce((sum, r) => sum + r.rating, 0);
    return total / itemReviews.length;
  };

  return { reviews, addReview, getReviewsForItem, getAverageRating };
};
