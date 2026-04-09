"use server";

import getCollection, { LINKS_COLLECTION } from "@/db";
import { LinkProps } from "@/types";

function isValidUrl(str: string): boolean {
  try {
    const { protocol } = new URL(str);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function isValidAlias(alias: string): boolean {
  return /^[a-zA-Z0-9_-]{1,50}$/.test(alias);
}

export default async function createLink(
  alias: string,
  url: string
): Promise<LinkProps | { error: string } | null> {
  if (!isValidUrl(url)) {
    return { error: "Please provide a valid http or https URL." };
  }

  if (!isValidAlias(alias)) {
    return {
      error:
        "Alias must be 1–50 characters and contain only letters, numbers, hyphens, or underscores.",
    };
  }

  const collection = await getCollection(LINKS_COLLECTION);

  // Check if alias is already taken
  const existing = await collection.findOne({ alias });
  if (existing) {
    return { error: `The alias "${alias}" is already taken. Please choose another.` };
  }

  const doc = {
    alias,
    url,
    createdAt: new Date(),
  };

  const res = await collection.insertOne(doc);

  if (!res.acknowledged) {
    return null;
  }

  return {
    id: res.insertedId.toHexString(),
    alias,
    url,
    createdAt: doc.createdAt.toString(),
  };
}