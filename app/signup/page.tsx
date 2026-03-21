"use client";

import { useActionState } from "react";
import { signupAction } from "@/app/actions/auth";

/*const initialState: FormState = {
  errors: {},
};*/
const initialState = { error: "" };

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(
    signupAction,
    initialState,
  );

  return (
    <form action={formAction}>
      <input name="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <input name="name" placeholder="Name" required />

      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Sign up"}
      </button>

      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
