import { axiosWithAuth } from "@/shared/api/interceptors";
import { Profile } from "../model/types";

export async function updateProfileReq(
  id: string,
  data: Profile
): Promise<Profile> {
  const res = await axiosWithAuth.patch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/users/${id}`,
    data
  );
  return res.data;
}
