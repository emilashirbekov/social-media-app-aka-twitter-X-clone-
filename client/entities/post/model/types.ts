export interface Tweet {
  content: string;
  imageUrl?: string;
}

export interface TweetData extends Tweet {
  id: string;
  author: {
    id: string;
    username: string;
    name: string;
    avatar: string;
  };
  isLiked: boolean;
  _count: {
    likes?: number;
    comments?: number;
  };
}

export interface TweetResponse {
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  posts: TweetData[];
}

export interface FetchPostsArgs {
  pageParam: number;
  limit?: number;
}

export interface CommentData {
  content: string;
  imageUrl?: string;
}

export interface CommentDataResponse {
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}
