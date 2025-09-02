import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account",
};

export default function SignInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Nested layouts should not render html/body or the navbar.
  // Root layout already controls global chrome and now hides navbar on /signin.
  return <>{children}</>;
}