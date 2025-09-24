import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectMongo from "@/lib/mongodb";
import UserModel from "@/models/User";
import prisma from "@/lib/postgres";
import pool from "@/lib/mysql";
import bcrypt from "bcryptjs";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        await connectMongo();

        const userMongo = await UserModel.findOne({ email: credentials.email });
        const userPg = await prisma.user.findUnique({ where: { email: credentials.email } });
        const [mysqlUsers]: any = await pool.query("SELECT * FROM users WHERE email = ?", [
          credentials.email,
        ]);

        const hashedPasswordMongo = userMongo?.password;
        const hashedPasswordPg = userPg?.password;
        const hashedPasswordMySQL = mysqlUsers?.[0]?.password;

        const valid =
          (hashedPasswordMongo ? await bcrypt.compare(credentials.password, hashedPasswordMongo) : false) ||
          (hashedPasswordPg ? await bcrypt.compare(credentials.password, hashedPasswordPg) : false) ||
          (hashedPasswordMySQL ? await bcrypt.compare(credentials.password, hashedPasswordMySQL) : false);

        if (!valid) return null;

        const name = userMongo?.name || userPg?.name || mysqlUsers?.[0]?.name || "کاربر";

        return { name, email: credentials.email };
      },
    }),
  ],

  session: { strategy: "jwt" },
  pages: { signIn: "/chapter6/signin" },
  secret: "test-secret-nextauth", // 🔹 فقط برای آموزش، نیاز به NEXTAUTH_SECRET واقعی نیست
  debug: true,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
