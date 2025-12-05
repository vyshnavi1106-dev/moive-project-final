export type Movie = {
  id: number;
  title: string;
  overview: string;
  release_date?: string;
  poster_path: string | null;
  vote_average?: number;
  genres?: { id: number; name: string }[];
  videos?: {
    results: Array<{
      key: string;
      site: string;
      type: string;
    }>;
  };
  runtime?: number;
  credits?: {
    cast: Array<{ name: string }>;
    crew: Array<{ job: string; name: string }>;
  };
};
