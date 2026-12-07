import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER ?? "http://localhost:4001";
const ARTICLES_API = `${HTTP_SERVER}/api/articles`;

export type Article = {
  _id: string;
  title: string;
  snippet?: string;
  imageUrl?: string;
  author?: { _id: string; username: string };
};

export type Bookmark = {
  _id: string;
  article: Article;
};

export type ArticleBookmark = {
  _id: string;
  user: { _id: string; username: string };
};

export type Comment = {
  _id: string;
  text: string;
  date: string;
  author?: { _id: string; username: string };
};

export const findRecentArticles = async (): Promise<Article[]> => {
  const response = await axios.get(ARTICLES_API);
  return response.data;
};

export const findAllArticles = async (): Promise<Article[]> => {
  const response = await axiosWithCredentials.get(ARTICLES_API, { params: { all: "true" } });
  return response.data;
};

export const searchArticles = async (criteria: string): Promise<Article[]> => {
  const response = await axios.get(`${ARTICLES_API}/search`, { params: { criteria } });
  return response.data;
};

export const findArticleById = async (articleId: string): Promise<Article | null> => {
  try {
    const response = await axios.get(`${ARTICLES_API}/${articleId}`);
    return response.data;
  } catch {
    return null;
  }
};

export const findArticlesByAuthor = async (userId: string): Promise<Article[]> => {
  const response = await axios.get(`${HTTP_SERVER}/api/users/${userId}/articles`);
  return response.data;
};

export const createArticle = async (article: { title: string; snippet: string; imageUrl: string }): Promise<Article> => {
  const response = await axiosWithCredentials.post(ARTICLES_API, article);
  return response.data;
};

export const updateArticle = async (articleId: string, article: { title: string; snippet: string; imageUrl: string }): Promise<Article> => {
  const response = await axiosWithCredentials.put(`${ARTICLES_API}/${articleId}`, article);
  return response.data;
};

export const deleteArticle = async (articleId: string) => {
  await axiosWithCredentials.delete(`${ARTICLES_API}/${articleId}`);
};

export const imageUrlError = (imageUrl: string) => {
  const link = imageUrl.trim();
  if (link && !link.startsWith("http://") && !link.startsWith("https://")) {
    return "Enter a link starting with http:// or https://, or leave it blank.";
  }
  return "";
};

export const findBookmarksByUser = async (userId: string): Promise<Bookmark[]> => {
  const response = await axios.get(`${HTTP_SERVER}/api/users/${userId}/bookmarks`);
  return response.data;
};

export const findBookmarksByArticle = async (articleId: string): Promise<ArticleBookmark[]> => {
  const response = await axios.get(`${ARTICLES_API}/${articleId}/bookmarks`);
  return response.data;
};

export const bookmarkArticle = async (articleId: string) => {
  const response = await axiosWithCredentials.post(`${ARTICLES_API}/${articleId}/bookmarks`);
  return response.data;
};

export const findCommentsByArticle = async (articleId: string): Promise<Comment[]> => {
  const response = await axios.get(`${ARTICLES_API}/${articleId}/comments`);
  return response.data;
};

export const createComment = async (articleId: string, text: string): Promise<Comment> => {
  const response = await axiosWithCredentials.post(`${ARTICLES_API}/${articleId}/comments`, { text });
  return response.data;
};
