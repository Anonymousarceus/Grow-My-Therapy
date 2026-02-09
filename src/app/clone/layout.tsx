import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lilac Template | Therapy for Adults in Minneapolis, MN",
  description: "Therapy for Adults in Minneapolis, MN. Live your life in full bloom.",
};

export default function CloneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
