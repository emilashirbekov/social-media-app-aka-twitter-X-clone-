import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPostReq } from "../api/create-post";
import { Tweet, TweetData } from "@/entities/post";

export function useCreatePost() {
  const queryClient = useQueryClient();

  const postMutation = useMutation<TweetData, Error, Tweet>({
    mutationKey: ["createPost"],
    mutationFn: createPostReq,
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["get posts"] });
    },
  });

  const createPost = (data: Tweet) => postMutation.mutate(data);

  const errorMessage = postMutation.isError
    ? postMutation.error instanceof Error
      ? postMutation.error.message
      : String(postMutation.error)
    : undefined;

  return {
    createPost,
    isLoading: postMutation.isPending,
    errorMessage,
  };
}
