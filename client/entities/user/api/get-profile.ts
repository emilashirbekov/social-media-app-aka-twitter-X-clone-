import { axiosWithAuth } from "@/shared/api";
import { Profile } from "../model/types";

export async function getProfile(id: string): Promise<Profile> {
  const res = await axiosWithAuth.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/users/${id}`
  );

  return res.data;
}
