import { betterAuth } from "better-auth"
import { apiKey } from "better-auth/plugins/api-key"
import { headers } from "next/headers"

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  plugins: [
    apiKey({
      apiKey: {
        enabled: true,
        length: 32,
        prefix: "ba_",
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      return true
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL as string],
})

export type Session = typeof auth.$Infer.Session
export type User = typeof auth.$Infer.User
