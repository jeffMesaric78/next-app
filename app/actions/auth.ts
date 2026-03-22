"use server";

import { redirect } from "next/navigation";
import {
  checkUser,
  addUser,
  checkEmail,
  createUserSession,
  getCurrentUser,
} from "../api/user";
import { hashPassword, generateSalt } from "@/lib/passwordHasher";

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const currentUser = await getCurrentUser();
  console.log("current user: " + JSON.stringify(currentUser));

  if (!email) {
    return { error: "Email required" };
  }

  console.log("email: " + email);
  console.log("password: " + password);

  ////need to check hashed password here...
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
  const email = formData.get("email") as string;

  if (!email) {
    return { error: "Email required" };
  }

  console.log("email: " + email);

  const exists = await checkEmail(email);

  if (exists) {
    return { error: "User with that email already exists" };
  }

  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  console.log("password: " + password);
  console.log("name: " + name);

  const salt = generateSalt();
  const hashedPassword = await hashPassword(password, salt);
  console.log(hashedPassword);

  const id: number = await addUser(email, hashedPassword, name, salt);

  if (id && id > 0) {
    await createUserSession(id);

    redirect(`/users/${id}`);
  } else {
    return { error: "User was not added" };
  }
}
