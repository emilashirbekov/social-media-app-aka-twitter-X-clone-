import { QueryClient, useMutation } from "@tanstack/react-query";
import { createCommentReq } from "../../../entities/post/api/create-comment";
import { CommentData, CommentDataResponse } from "./types";

type CommentVariables = {
  postId: string;
  data: CommentData;
};

export function useCreateComment() {
  const queryClient = new QueryClient();
  const commentMutation = useMutation<
    CommentDataResponse,
    Error,
    CommentVariables
  >({
    mutationKey: ["createComment"],
    mutationFn: ({ postId, data }) => createCommentReq(data, postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get comments"] });
    },
  });

  const createComment = (data: CommentData, postId: string) =>
    commentMutation.mutate({
      postId,
      data,
    });

  const errorMessage = commentMutation.isError
    ? commentMutation.error instanceof Error
      ? commentMutation.error.message
      : String(commentMutation.error)
    : undefined;

  return {
    createComment,
    isLoading: commentMutation.isLoading,
    errorMessage,
  };
}
