"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";

/*const initialState: FormState = {
  errors: {},
};*/
const initialState = { error: "" };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction}>
      <input name="username" placeholder="Username" required />
      <input name="password" type="password" placeholder="Password" required />

      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>

      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
