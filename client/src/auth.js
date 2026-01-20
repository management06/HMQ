import { createAuthClient } from "better-auth/react";

const staffClientPlugin = () => {
  return {
    id: "staff",
    $InferServerPlugin: {
      endpoints: {
        signInStaff: {
          method: "POST",
          body: { staffId: "string", password: "string" },
        },
      },
    },
  };
};

export const authClient = createAuthClient({
  baseURL: "http://localhost:5000",
  plugins: [staffClientPlugin()],
});
