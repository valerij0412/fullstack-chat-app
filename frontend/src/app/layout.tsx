import type { Metadata } from "next";
import { ReactQueryProvider } from "@/lib/react-query";
import styles from "./layout.module.scss";

export const metadata: Metadata = {
  title: "Fullstack Chat App",
  description: "Real-time chat application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={styles.body}>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
