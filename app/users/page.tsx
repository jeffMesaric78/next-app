import Link from "next/link";
import { getUsers, getUsers2, User } from "../api/user";
import { getTimestamp } from "@/lib/util";
import React from "react";

export const revalidate = 20;

export default async function UsersPage() {
  ///replace this with getStaticProps?? can put revalidate options there...
  const data = await getUsers();

  //const users = await getUsers2();
  //console.log("data2: " + users);

  const timestamp = getTimestamp();

  return (
    <div>
      <h2>List of Users</h2>
      <ul>
        {data.map((item) => (
          <React.Fragment key={item.id}>
            <li>
              username: {item.name}, email: {item.email}, {timestamp}
            </li>
            {item.portal_id && item.portal_id.length > 0 && (
              <Link href={`/sites/${item.portal_id}`}>Portal</Link>
            )}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
}
