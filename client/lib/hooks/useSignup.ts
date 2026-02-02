import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/useAuthStore";
import { toast } from "@/hooks/use-toast";

export function useSignup() {
  const signUpFn = useAuthStore((s) => s.signUp);

  return useMutation<{ token?: string }, unknown, { email: string; name: string; password: string; image?: string; callbackURL?: string }, Record<string, any>>({
    mutationFn: signUpFn,
    onSuccess(data) {
      if (data?.token) {
        toast({ title: "Signed up", description: "Welcome — redirecting…" });
      } else {
        toast({ title: "Verify your email", description: "Check your inbox for a verification link." });
      }
    },
    onError(err: any) {
      toast({ title: "Signup failed", description: err?.message || String(err) });
    },
  });
}

export default useSignup;
