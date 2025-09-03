export interface Profile {
  id?: string;
  username: string;
  name: string;
  bio: string;
  avatar: string;
  createdAt?: string;
  count?: {
    posts: 22;
    followers: 0;
    following: 0;
  };
}

export interface UpdateProfileVariables {
  id: string;
  data: Profile;
}
