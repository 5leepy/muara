import NextAuth from "next-auth";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [], // Add providers here (e.g., GitHub, Google)
  callbacks: {
    async session({ session, user }) {
      // Add custom logic here (e.g., adding workspace_id to session)
      return session;
    },
  },
});
