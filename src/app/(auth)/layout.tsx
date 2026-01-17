import { redirect } from "next/navigation"
import { getServerSession } from "@/lib/auth"
import { BalancaLogo } from "@/components/shared/balanca-logo"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()
  
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container relative flex h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <div className="relative hidden h-full flex-col bg-gradient-primary p-10 text-white lg:flex">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-teal-600/90" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            <BalancaLogo className="h-8 w-8 mr-2" />
            BALANCA
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-lg">
                &ldquo;This system has brought clarity to my finances and eliminated 
                confusion. Now everyone knows exactly where the money goes.&rdquo;
              </p>
              <footer className="text-sm">Emile, Early User</footer>
            </blockquote>
          </div>
        </div>
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}