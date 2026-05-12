import type { User, Order, Quote, UploadedFile } from "@prisma/client";
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: "customer" | "staff" | "admin";
    };
  }
}

export type SafeUser = Omit<User, "accounts" | "sessions">;

export type OrderWithRelations = Order & {
  quote?: Quote | null;
  file?: UploadedFile | null;
  user?: SafeUser;
};

export type QuoteWithRelations = Quote & {
  file?: UploadedFile | null;
  user?: SafeUser;
};
