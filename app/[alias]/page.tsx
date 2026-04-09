// app/[alias]/page.tsx

import { redirect, notFound } from "next/navigation";
import getLinkByAlias from "@/lib/getLinkByAlias";

export default async function AliasPage({
  params,
}: {
  params: Promise<{ alias: string }>;
}) {
  const { alias } = await params;

  const link = await getLinkByAlias(alias);

  if (link === null) {
    notFound();
  }

  redirect(link.url);
}