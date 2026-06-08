export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  mockUrl: string;
  tech: string[];
}

export interface OrderFormValues {
  name: string;
  whatsapp: string;
  websiteType: string;
  notes: string;
}
