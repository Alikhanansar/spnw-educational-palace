export interface Instructor {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  photo?: string;
  initials?: string;
  status: string;
  createdAt: string;
}

export interface Director {
  id: string;
  name: string;
  role: string;
  title: string;
  bio: string;
  photo?: string;
  status: string;
  createdAt: string;
}
