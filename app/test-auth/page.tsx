import { auth } from "@/auth";

export default async function TestAuth() {
  const session = await auth(); // now works
  return (
    <pre style={{ padding: 20 }}>
      {JSON.stringify(session, null, 2)}
    </pre>
  );
}
