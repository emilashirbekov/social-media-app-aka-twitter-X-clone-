export const routes = {
  feed: "/feed",
  auth: {
    login: "/auth/login",
    register: "/auth/register",
  },
  profile: (id: string | number) => `/dashboard/profile/${id}`,
} as const;
