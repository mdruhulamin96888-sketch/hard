
import { SignIn } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="h-9 w-9"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.73 0-5.3-.61-7.5-1.65Z"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome Back!
          </h1>

          <p className="mt-3 text-slate-400">
            Sign in to continue to your account
          </p>
        </div>

        {/* Sign In Card */}
        <div className="rounded-3xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/30 sm:p-8">

          <Suspense
            fallback={
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
              </div>
            }
          >
            <SignIn
              forceRedirectUrl="/dashboard"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "w-full shadow-none border-none",
                  headerTitle: "text-2xl font-bold text-slate-900",
                  headerSubtitle: "text-slate-500",
                  formButtonPrimary:
                    "bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all",
                  formFieldInput:
                    "rounded-xl border-slate-200 focus:ring-2 focus:ring-indigo-500",
                  footerActionLink:
                    "text-indigo-600 hover:text-indigo-700 font-semibold",
                  socialButtonsBlockButton:
                    "rounded-xl border border-slate-200 hover:bg-slate-50",
                },
                layout: {
                  socialButtonsPlacement: "top",
                  showOptionalFields: false,
                },
              }}
            />
          </Suspense>

        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          Secure login powered by{' '}
          <span className="font-semibold text-indigo-400">Clerk</span>
        </p>

        <p className="mt-3 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </main>
  )
}
