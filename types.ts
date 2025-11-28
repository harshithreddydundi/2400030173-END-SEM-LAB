export interface Faculty {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  email: string;
  phone?: string;
  image: string;
}

export interface Course {
  code: string;
  title: string;
  credits: number;
}

export interface Department {
  id: string;
  name: string;
  slug: string;
  heroImage: string;
  description: string;
  vision: string;
  mission: string[];
  hod: {
    name: string;
    message: string;
    image: string;
  };
  faculty: Faculty[];
  contact: {
    email: string;
    phone: string;
    location: string;
  };
}