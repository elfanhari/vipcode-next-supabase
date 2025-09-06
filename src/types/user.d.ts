interface IUser {
  id: number;
  name: string;
  age: number;
  avatar: string;
  email: string;
  password: string;
  created_at: string;
  job_id: number;
  jobs?: {
    id: number;
    name: string;
  } | null;
}

export type { IUser };
