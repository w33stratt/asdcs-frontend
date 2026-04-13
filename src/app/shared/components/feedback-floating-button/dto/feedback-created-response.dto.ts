export interface FeedbackCreatedResponseDTO {
  id: string;
  app: string;
  review_text: string;
  rating: number;
  personal_number: number;
  personal_unit?: string;
  personal_name?: string;
  scope: string[];
  created_at?: Date;
  updated_at?: Date;
}
