export interface Project {
  id: string;
  name: string;
  category: string;
  date?: string;
  description: string;
  technologies: string[];
  repository: string;
  image?: string;
  imageAlt?: string;
  features?: string[];
  note?: string;
  featured?: boolean;
  demo?: string;
}
export interface Achievement {
  title: string;
  issuingOrganization?: string;
  recognition: string;
  date: string;
  description: string;
  score?: string;
  detail?: string;
  certificateUrl?: string;
  credentialVerificationUrl?: string;
  certificateThumbnail?: string;
}
