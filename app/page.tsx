import { redirect } from "next/navigation";
import { defaultViewId } from "@/views";

export default function Home() {
  redirect(`/views/${defaultViewId}`);
}
