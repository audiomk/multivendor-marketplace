import NextAuth from "next-auth";
import { authConfig } from "./lib/auth/config";

// Call NextAuth once
const { handlers, auth, signIn, signOut } = NextAuth(authConfig);

// Export everything consistently
export { handlers, auth, signIn, signOut };
export default handlers;
