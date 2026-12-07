import axios from "axios";

const WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php";

export type WikipediaResult = {
  pageid: number;
  title: string;
  snippet: string;
};

export const searchWikipedia = async (criteria: string): Promise<WikipediaResult[]> => {
  const response = await axios.get(WIKIPEDIA_API, {
    params: { action: "query", list: "search", srsearch: criteria, format: "json", origin: "*" },
  });
  return response.data.query.search.map((result: WikipediaResult) => ({
    ...result,
    snippet: result.snippet.replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&"),
  }));
};

export const wikipediaUrl = (pageid: number) => `https://en.wikipedia.org/?curid=${pageid}`;
