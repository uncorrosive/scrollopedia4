export interface WikiPageImage {
  source: string;
  width: number;
  height: number;
}

export interface WikiPage {
  pageid: number;
  title: string;
  extract: string; // The verbatim text
  thumbnail?: WikiPageImage;
  original?: WikiPageImage;
  fullurl: string; // Canonical URL
}

export interface WikiAPIResponse {
  query?: {
    pages?: Record<string, WikiPage>;
  };
  continue?: {
    continue: string;
    [key: string]: string;
  };
}

export interface SeedLink {
  ns: number; // Namespace (0 is main article)
  title: string;
}

export interface WikiLinkResponse {
  query?: {
    pages?: Record<string, {
      links?: SeedLink[];
    }>;
  };
}
