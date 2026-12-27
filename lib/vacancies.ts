export type Vacancy = {
  id: string;
  title: string;
  country: string;
  city: string;
  salary: string;
  employmentType: string;
  experience: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  published?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type VacancyInput = Omit<Vacancy, "id" | "createdAt" | "updatedAt">;
