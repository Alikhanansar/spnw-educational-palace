export interface Testimonial {
  id: string | number;
  name: string;
  role: string;
  quote: string;
  image: string;
  course?: string;
  rating?: number;
  session?: string;
}
