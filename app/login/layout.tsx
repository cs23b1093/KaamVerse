import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to your account",
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Nested layouts should not render html/body or the navbar.
  // Root layout already controls global chrome and now hides navbar on /login.
  return <>{children}</>;
}