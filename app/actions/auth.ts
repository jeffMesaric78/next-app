"use server";

import { redirect } from "next/navigation";
import { checkUser, addUser } from "../api/user";

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as String;
  const password = formData.get("password") as String;

  if (!email) {
    return { error: "Email required" };
  }

  console.log("email: " + email);
  console.log("password: " + password);

  const user = await checkUser(email, password);

  if (user == undefined) {
    return { error: "User not found" };
  } else {
    const id = user.id;
    redirect(`/users/${id}`);
    //return { error: "" };
  }
}

export async function signupAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as String;
  const password = formData.get("password") as String;
  const name = formData.get("name") as String;

  if (!email) {
    return { error: "Email required" };
  }

  console.log("email: " + email);
  console.log("password: " + password);
  console.log("name: " + name);

  const id: number = await addUser(email, password, name);

  if (id && id > 0) {
    redirect(`/users/${id}`);
  } else {
    return { error: "User was not added" };
  }
}
