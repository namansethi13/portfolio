const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api$/, "");

export function getMediaUrl(path: string): string {
  if (!path || path.startsWith("http")) return path;
  return `${BACKEND_BASE_URL}${path}`;
}

export interface FetchResult<T> {
  error: boolean;
  data: T | null;
}

async function handleResponse<T>(response: Response): Promise<FetchResult<T>> {
  const error = response.status !== 200;
  const data = !error ? await response.json() : null;
  return { error, data };
}

export interface Post {
  id: number;
  title: string;
  description: string;
  created_date: string;
  thumbnail: string | null;
  url: string;
}

export interface Section {
  id: number;
  section_type: "title" | "raw_content" | "image" | "footer";
  section_title: string | null;
  content: string | null;
  image: string | null;
  alt_text: string | null;
  order: number;
}

export interface PostDetail extends Post {
  sections: Section[];
}

export interface Profile {
  name: string;
  tagline: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  twitter_url: string;
  resume_url: string;
}

export async function fetchBlogPosts(): Promise<FetchResult<Post[]>> {
  const response = await fetch(`${API_BASE_URL}/blog/`);
  return handleResponse(response);
}

export async function fetchBlogPost(id: string): Promise<FetchResult<PostDetail>> {
  const response = await fetch(`${API_BASE_URL}/blog/${id}`);
  return handleResponse(response);
}

export async function fetchProfile(): Promise<FetchResult<Profile>> {
  const response = await fetch(`${API_BASE_URL}/profile/`);
  return handleResponse(response);
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  tech_stack: string[];
  link: string;
  github_url: string;
  image: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface Technology {
  id: number;
  name: string;
  logo_url: string;
}

async function fetchList<T>(path: string): Promise<FetchResult<T[]>> {
  const response = await fetch(`${API_BASE_URL}/${path}/`);
  return handleResponse(response);
}

export const fetchExperience = () => fetchList<Experience>("experience");
export const fetchProjects = () => fetchList<Project>("projects");
export const fetchEducation = () => fetchList<Education>("education");
export const fetchTechnologies = () => fetchList<Technology>("technologies");
