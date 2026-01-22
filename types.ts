
export interface BusinessUnit {
  id: string;
  name: string;
  logo: string;
  sector: 'URBAN' | 'LOGISTICS' | 'AUTOMOTIVE' | 'ENERGY';
  description: string;
  image: string;
}

export interface Metric {
  label: string;
  value: number;
  suffix: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}
