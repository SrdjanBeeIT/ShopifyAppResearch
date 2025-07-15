import { useLoaderData } from "@remix-run/react";
import { json } from "@remix-run/node";
import { PrismaClient } from "@prisma/client";
import { useEffect, useState } from "react";

const prisma = new PrismaClient();

export const loader = async () => {
  const stores = await prisma.store.findMany();
  return json(stores);
};

export default function MapPage() {
  const stores = useLoaderData<typeof loader>();
  const [ClientMap, setClientMap] = useState<null | React.FC<any>>(null);

  useEffect(() => {
    import("../components/ClientMap").then((mod) => {
      setClientMap(() => mod.default);
    });
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      {ClientMap ? <ClientMap stores={stores} /> : <p>Loading map...</p>}
    </div>
  );
}
