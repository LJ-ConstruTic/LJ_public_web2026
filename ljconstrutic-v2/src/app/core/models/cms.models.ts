export interface LanguageItem {
  code: string;
  name: string;
  nativeName: string;
  order: number;
}

export interface LanguagesResponse {
  items: LanguageItem[];
}

export interface MediaItem {
  id: string;
  type: string;
  url: string;
  mimeType: string | null;
  width: number | null;
  height: number | null;
  role: string | null;
  order: number;
}

export interface CmsBlock {
  id: string;
  key: string;
  type: string;
  htmlTag: string | null;
  order: number;
  content: string | null;
  altText: string | null;
  ariaLabel: string | null;
  properties: Record<string, unknown>;
  media: MediaItem[];
  children: CmsBlock[];
}

export interface CmsSection {
  id: string;
  key: string;
  type: string;
  scope: string;
  order: number;
  settings?: Record<string, unknown>;
  blocks: CmsBlock[];
}

export interface PageSeo {
  title: string | null;
  description: string | null;
}

export interface CmsPage {
  id: string;
  slug: string;
  route: string;
  pageType: string;
  language: string;
  fallbackLanguage: string | null;
  version?: string;
  title: string;
  description: string | null;
  seo: PageSeo | null;
  sections: CmsSection[];
}

export interface PageResponse {
  page: CmsPage;
  meta: { generatedAt: string; etag: string };
}

export interface SiteInfo {
  code: string;
  name: string;
  defaultLanguage: string;
}

export interface BootstrapResponse {
  site: SiteInfo;
  language: string;
  languages: LanguageItem[];
  sections: CmsSection[];
}

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
  phone?: string;
  website: string;
  captchaToken: string;
}

export interface ContactResponse {
  requestId: string;
  status: string;
  createdAt?: string;
  message?: string;
}

export type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface PageState {
  page: CmsPage | null;
  status: LoadStatus;
  error: string | null;
  loadedAt: number;
}
