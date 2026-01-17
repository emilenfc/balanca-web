import { cookies } from "next/headers"
import { jwtVerify } from "jose"

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET || "your-secret-key"

export async function getServerSession() {
  const cookieStore = cookies()
  const token = cookieStore.get("accessToken")?.value

  if (!token) {
    return null
  }

  try {
    const secret = new TextEncoder().encode(JWT_SECRET)
    const { payload } = await jwtVerify(token, secret)
    
    return {
      user: {
        id: payload.user_id as string,
        phoneNumber: payload.phone_number as string,
        email: payload.email as string,
      },
      expires: new Date(payload.exp! * 1000),
    }
  } catch (error) {
    console.error("Invalid token:", error)
    return null
  }
}