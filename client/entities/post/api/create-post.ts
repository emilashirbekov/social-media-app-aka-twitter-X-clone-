import { axiosWithAuth } from "@/shared/api/interceptors";
import { Tweet } from "@/entities/post";

export async function createPostReq(data: Tweet) {
  const res = await axiosWithAuth.post(
    `${process.env.SERVER_URL}/posts`,
    data,
    {}
  );
  return res.data;
}
