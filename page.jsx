import { redirect } from "next/navigation";

/**
 * Safety net only. next.config.mjs rewrites "/" to the static site before this page
 * ever runs; if that rewrite is ever removed, visitors still land on the site.
 */
export default function Page() {
  redirect("/site.html");
}
