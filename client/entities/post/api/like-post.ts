import { axiosWithAuth } from "@/shared/api/interceptors";

export async function likePostReq(postId: string) {
  const res = await axiosWithAuth.post(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/likes/${postId}`
  );
  return res.data;
}
