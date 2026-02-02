import { useMutation } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client";

async function signOut() {
  const res = await authClient.signOut({}, { credentials: "include" });
  if (res.error) throw new Error(res.error?.message || "Sign out failed");
  return res.data;
}

export default function useSignout() {
  return useMutation({
    mutationFn: signOut,
  });
}