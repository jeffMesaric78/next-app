import { getUser } from "@/app/api/user";
import Appointments from "@/app/Appointments";
import { getTimestamp } from "@/lib/util";
import Link from "next/link";

export const dynamicParams = false;

/*export async function generateStaticParams() {
  return [{ id: "1" }, { id: "3" }];
}*/

// Make the component function 'async'
export default async function UserPage({
  params,
}: {
  params: Promise<{ id: any }>; // Type params as a Promise in TypeScript
}) {
  // Await the params to access the slug
  const { id } = await params;

  // You can now use slug for data fetching or other logic
  // const postData = await fetchPost(slug);

  const data = await getUser(id);
  console.log(data);

  const timestamp = getTimestamp();

  //const userInstance: Practitioner = { id: 1, name: data.name };
  console.log("portal id: " + data.portal_id);

  return (
    <div>
      {data === undefined ? (
        "???"
      ) : (
        <>
          <h1>
            Name: {data.name}, timestamp: {timestamp}
          </h1>
          <Appointments practitioner={{ id: 1, name: data.name }} />
          {data.portal_id && data.portal_id.length > 0 && (
            <Link href={`/sites/${data.portal_id}`}>Portal</Link>
          )}
        </>
      )}
      {/* ... rest of your component */}
    </div>
  );
}
