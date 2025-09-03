export interface UserData {
  id: string;
  email: string;
  username: string;
  name: string;
  bio: string;
  avatar: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: UserData;
  access_token: string;
  refresh_token: string;
}

export interface RegisterData extends Omit<UserData, "id"> {
  password: string;
}

export type RegisterResponse = LoginResponse;
