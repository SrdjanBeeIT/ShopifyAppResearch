import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prisma } from "~/utils/db.server";
import { MapComponent } from "~/components/MapComponent";

export const loader: LoaderFunction = async () => {
  const stores = await prisma.store.findMany();
  return json(stores);
};

export default function MapPage() {
  const stores = useLoaderData<typeof loader>();
  return (
    <div>
      <h1 style={{ fontSize: "24px", marginBottom: "1rem" }}>Store Locations</h1>
      <MapComponent stores={stores} />
    </div>
  );
}
