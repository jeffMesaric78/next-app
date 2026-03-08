// Make the component function 'async'
export default async function TenantPage({
  params,
}: {
  params: Promise<{ subdomain: string }>; // Type params as a Promise in TypeScript
}) {
  // Await the params to access the slug

  const { subdomain } = await params;
  console.log(subdomain);
  return <h1>Welcome to the portal for {subdomain}</h1>;
}
