import { json } from "@remix-run/node";
import { prisma } from "~/utils/db.server"; // vidi naredni korak

export async function loader() {
  const stores = await prisma.store.findMany();
  return json(stores);
}
