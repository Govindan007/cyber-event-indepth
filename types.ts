
export interface EventData {
  title: string;
  poster: string;
  amount: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  description: string[];
  coordinator: {
    name: string;
    phone: string;
  };
}
