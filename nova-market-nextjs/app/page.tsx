import { currentUser } from "@/lib/auth";
import Storefront from "@/components/Storefront";

export default async function Home() {
  const user = await currentUser();

  return (
    <Storefront
      signedIn={!!user}
      email={user?.email || ""}
    />
  );
}