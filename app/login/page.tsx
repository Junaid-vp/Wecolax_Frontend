import { redirect } from "next/navigation";

export default function LoginRedirectPage() {
  redirect("/join/business?mode=login");
}
