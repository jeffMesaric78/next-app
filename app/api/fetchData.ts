import { query } from "@/lib/db";

export const getUser = async (id: any): Promise<any> => {
  try {
    const text = "SELECT * FROM user_account WHERE id = $1";
    const idNum = Number(id);
    const values = [idNum];

    const { 0: data } = await query(text, values);
    return data;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
};
