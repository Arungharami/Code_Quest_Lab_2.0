import type { ReactNode } from "react";
export const metadata = { title: "Code Quest Lab 2.0" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
