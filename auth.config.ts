import type { NextAuthConfig, Session } from 'next-auth';

type SessionRole = 'USER' | 'ADMIN';

type AuthCallbackInput = {
  auth: Session | null;
  request: {
    nextUrl: URL;
  };
};

type TokenShape = Record<string, unknown> & {
  id?: string;
  role?: SessionRole;
};

function normalizeRole(role: unknown): SessionRole {
  return role === 'ADMIN' ? 'ADMIN' : 'USER';
}

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }: AuthCallbackInput) {
      const isLoggedIn = !!auth?.user;
      const isOnAdminDashboard = nextUrl.pathname.startsWith('/admin');

      if (isOnAdminDashboard) {
        return isLoggedIn && auth.user?.role === 'ADMIN';
      }

      return true;
    },
    async jwt({
      token,
      user,
    }: {
      token: TokenShape;
      user?: { id?: string; role?: SessionRole };
    }) {
      if (user) {
        token.id = user.id ?? '';
        token.role = normalizeRole(user.role);
      }
      return token;
    },
    async session({
      session,
      token,
    }: {
      session: Session;
      token: TokenShape;
    }) {
      if (session.user) {
        session.user.id = typeof token.id === 'string' ? token.id : '';
        session.user.role = normalizeRole(token.role);
      }
      return session;
    },
  },
  providers: [], // Configured in src/auth.ts
} satisfies NextAuthConfig;