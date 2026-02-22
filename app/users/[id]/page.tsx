import { getUser } from "@/app/api/fetchData";

// Make the component function 'async'
export default async function User({
  params,
}: {
  params: Promise<{ id: string }>; // Type params as a Promise in TypeScript
}) {
  // Await the params to access the slug
  const { id } = await params;

  // You can now use slug for data fetching or other logic
  // const postData = await fetchPost(slug);

  const data = await getUser(id);
  console.log(data);

  return (
    <div>
      <h1>Name: {data === undefined ? "???" : data.username}</h1>
      {/* ... rest of your component */}
    </div>
  );
}
