export type CurrentUser = {
  id: string;
  nickname: string;
  role: "user" | "admin";
};

export const currentUser: CurrentUser = {
  id: "demo-user-1",
  nickname: "예비부부 민지",
  role: "admin",
};

export function getCurrentUser() {
  return currentUser;
}

export function requireAdmin() {
  const user = getCurrentUser();

  return user.role === "admin" ? user : null;
}
