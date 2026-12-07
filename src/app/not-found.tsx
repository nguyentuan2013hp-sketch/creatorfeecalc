import type { Metadata } from "next";
import { LocaleRootLayout } from "@/components/LocaleRootLayout";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "404 Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <LocaleRootLayout locale="en">
      <NotFoundView />
    </LocaleRootLayout>
  );
}
