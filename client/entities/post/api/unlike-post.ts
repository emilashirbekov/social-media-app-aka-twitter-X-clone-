import { axiosWithAuth } from "@/shared/api/interceptors";

export async function unlikePostReq(postId: string) {
  const res = await axiosWithAuth.delete(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/likes/${postId}`
  );
  return res.data;
}
