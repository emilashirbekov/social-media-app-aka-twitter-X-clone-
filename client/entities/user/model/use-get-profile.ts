import { Profile } from "./types";
import { getProfile } from "../api/get-profile";
import { queryOptions, useQuery } from "@tanstack/react-query";

function groupOptions(id: string) {
  return queryOptions<Profile>({
    queryKey: ["get profile", id],
    queryFn: () => getProfile(id),
  });
}

export function useGetProfile(id: string | undefined) {
  const { data, error, isLoading } = useQuery(groupOptions(id!));

  return {
    profile: data,
    error,
    isLoading,
  };
}
