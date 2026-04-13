export interface FeedbackFormDTO {
  app: string;
  personal_number: string;
  rating: number;
  review_text: string;
  scope?: string[];
}
