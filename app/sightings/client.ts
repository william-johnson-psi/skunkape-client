import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER ?? "http://localhost:4001";

export type Sighting = {
  _id: string;
  title: string;
  description?: string;
  location?: string;
  date: string;
  author?: { _id: string; username: string };
};

export const findSightingsByUser = async (userId: string): Promise<Sighting[]> => {
  const response = await axios.get(`${HTTP_SERVER}/api/users/${userId}/sightings`);
  return response.data;
};

export const findRecentSightings = async (): Promise<Sighting[]> => {
  const response = await axios.get(`${HTTP_SERVER}/api/sightings`);
  return response.data;
};

export const createSighting = async (sighting: { title: string; description: string; location: string; date: string }): Promise<Sighting> => {
  const response = await axiosWithCredentials.post(`${HTTP_SERVER}/api/sightings`, sighting);
  return response.data;
};
