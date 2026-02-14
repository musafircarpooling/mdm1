
export interface Product {
  id: string;
  name: string;
  description: string;
  exportSize: string;
  cutSizes: string[];
  image: string;
}

export interface Project {
  id: string;
  location: string;
  stone: string;
}

export interface TechSpec {
  property: string;
  standard: string;
  value: string;
}
