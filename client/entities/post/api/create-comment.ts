import { axiosWithAuth } from "@/shared/api/interceptors";
import { CommentData } from "../model/types";

export async function createCommentReq(data: CommentData, postId: string) {
  const res = await axiosWithAuth.post(`/posts/${postId}/comments`, data);
  return res.data;
}
