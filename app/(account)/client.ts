import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER ?? "http://localhost:4001";
const USERS_API = `${HTTP_SERVER}/api/users`;

export type Role = "Enthusiast" | "Researcher" | "Admin";

export const ROLE_LABELS: Record<Role, string> = {
  Enthusiast: "Skunkape Enthusiast",
  Researcher: "Skunkape Expert Researcher",
  Admin: "Skunkape Admin",
};

export type User = {
  _id: string;
  username: string;
  role: Role;
  credentials?: string;
  adminSince?: string;
};

export const signup = async (user: { username: string; password: string; role: Role; credentials: string }) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signup`, user);
  return response.data;
};

export const signin = async (credentials: { username: string; password: string }) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signin`, credentials);
  return response.data;
};

export const profile = async (): Promise<User | null> => {
  try {
    const response = await axiosWithCredentials.get(`${USERS_API}/profile`);
    return response.data;
  } catch {
    return null;
  }
};

export const updateProfile = async (updates: { password?: string; credentials?: string }): Promise<User> => {
  const response = await axiosWithCredentials.put(`${USERS_API}/profile`, updates);
  return response.data;
};

export const signout = async () => {
  await axiosWithCredentials.post(`${USERS_API}/signout`);
};

export const searchUsers = async (criteria: string): Promise<User[]> => {
  const response = await axios.get(`${USERS_API}/search`, { params: { criteria } });
  return response.data;
};

export const findUserById = async (userId: string): Promise<User | null> => {
  try {
    const response = await axios.get(`${USERS_API}/${userId}`);
    return response.data;
  } catch {
    return null;
  }
};

export const findAllUsers = async (): Promise<User[]> => {
  const response = await axiosWithCredentials.get(USERS_API);
  return response.data;
};

export const updateUserAsAdmin = async (userId: string, updates: { password?: string; credentials?: string }): Promise<User> => {
  const response = await axiosWithCredentials.put(`${USERS_API}/${userId}`, updates);
  return response.data;
};

export const deleteUser = async (userId: string) => {
  await axiosWithCredentials.delete(`${USERS_API}/${userId}`);
};
