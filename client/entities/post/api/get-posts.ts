import { axiosBase } from "@/shared/api";
import { FetchPostsArgs } from "../model/types";

export async function fetchPosts({ pageParam, limit }: FetchPostsArgs) {
  const { data } = await axiosBase.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/posts`,
    {
      params: { page: pageParam, limit },
    }
  );
  return data;
}
