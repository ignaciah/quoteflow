import { defineAuth } from "@aws-amplify/backend";

/** Business owners sign in with email. Customers can request a quote as guests. */
export const auth = defineAuth({
  loginWith: { email: true },
});
