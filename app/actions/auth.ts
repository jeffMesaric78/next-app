"use server";

import { redirect } from "next/navigation";
import { checkUser } from "../api/user";

export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get("username") as String;
  const password = formData.get("password") as String;

  if (!username) {
    return { error: "Username required" };
  }

  console.log("username: " + username);
  console.log("password: " + password);

  const user = await checkUser(username, password);

  if (user == undefined) {
    return { error: "User not found" };
  } else {
    redirect("/dashboard");
    //return { error: "" };
  }
}
