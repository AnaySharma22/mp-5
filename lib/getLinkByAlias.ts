import getCollection, { LINKS_COLLECTION } from "@/db";
import { LinkProps } from "@/types";

export default async function getLinkByAlias(
  alias: string
): Promise<LinkProps | null> {
  const collection = await getCollection(LINKS_COLLECTION);
  const data = await collection.findOne({ alias });

  if (!data) return null;

  return {
    id: data._id.toHexString(),
    alias: data.alias,
    url: data.url,
    createdAt: data.createdAt.toString(),
  };
}