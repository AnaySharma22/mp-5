export type LinkProps = {
  id: string;
  alias: string;
  url: string;
  createdAt: string;
};

export type CreateLinkResult = LinkProps | { error: string } | null;