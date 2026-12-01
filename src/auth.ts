import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from './lib/prisma';

type SessionRole = 'USER' | 'ADMIN';

function normalizeRole(role: unknown): SessionRole {
  return role === 'ADMIN' ? 'ADMIN' : 'USER';
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/giovanni',
  },
  providers: [
    Credentials({
      name: 'Admin Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === 'string'
            ? credentials.email.trim().toLowerCase()
            : '';
        const password =
          typeof credentials?.password === 'string' ? credentials.password : '';

        if (!email || !password) return null;

        try {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (user?.password) {
            const isValid = await bcrypt.compare(password, user.password);
            if (!isValid) return null;

            return {
              id: user.id,
              name: user.name ?? 'Admin',
              email: user.email,
              role: normalizeRole(user.role),
            };
          }
        } catch (error) {
          console.error('Database auth lookup failed:', error);
        }

        const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const envPassword = process.env.ADMIN_PASSWORD;

        if (envEmail && envPassword && email === envEmail && password === envPassword) {
          return {
            id: 'env-admin',
            name: 'Ekason Admin',
            email: envEmail,
            role: 'ADMIN',
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = normalizeRole(user.role);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === 'string' ? token.id : '';
        session.user.role = normalizeRole(token.role);
      }
      return session;
    },
  },
});