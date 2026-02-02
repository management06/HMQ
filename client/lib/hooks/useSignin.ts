import { useMutation } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client";

type Payload = {
  email: string;
  password: string;
  staffId?: string;
  callbackURL?: string;
};

async function signIn(payload: Payload) {
  const res = await authClient.signIn.email({ ...payload }, { credentials: "include" });

  if (res.error) {
    throw new Error(res.error?.message || "Sign in failed");
  }

  return res.data;
}

export default function useSignin() {
  return useMutation({
    mutationFn: signIn,
  });
}