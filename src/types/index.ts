export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface AppState {
  users: {
    data: User[];
    loading: boolean;
    error: string | null;
  };
  posts: {
    data: Post[];
    loading: boolean;
    error: string | null;
  };
  currentUser: User | null;
}
