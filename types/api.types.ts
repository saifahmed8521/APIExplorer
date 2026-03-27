export type ApiCategory =
  | "Weather"
  | "AI"
  | "Finance"
  | "Crypto"
  | "Images"
  | "Sports"
  | "Health"
  | "Travel";

export type ApiAuthType = "No" | "API Key" | "OAuth2";

export interface ApiItem {
  id: string;
  name: string;
  slug: string;
  category: ApiCategory;
  description: string;
  auth: ApiAuthType;
  https: boolean;
  url?: string;
  icon?: string;
}