import { fetchPosts } from "@/entities/post/api/get-posts";
import {
  useInfiniteQuery,
  UseInfiniteQueryOptions,
} from "@tanstack/react-query";
import { TweetResponse } from "./types";

const infiniteQueryOptions: UseInfiniteQueryOptions<TweetResponse> = {
  queryKey: ["get posts"],
  queryFn: ({ pageParam = 1 }) => fetchPosts({ pageParam, limit: 5 }),
  getNextPageParam: (lastPage) => {
    const { page, total } = lastPage.pagination;
    return page < total ? page + 1 : undefined;
  },
  keepPreviousData: true,
};

export function useGetPosts() {
  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(infiniteQueryOptions);

  return {
    posts: data?.pages.flatMap((page) => page.posts) ?? [],
    fetchNextPage,
    error,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
  };
}
