import { redirect } from "next/navigation";

// The library is now the Watch home page.
export default function LibraryPage() {
  redirect("/watch");
}
