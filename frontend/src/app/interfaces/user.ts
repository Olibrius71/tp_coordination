import {Company} from "@/app/interfaces/company";

export interface User {
  id: number;
  username?: string | null;
  email?: string | null;
  password?: Uint8Array | null; // bytea is binary data
  company_id?: number | null;
  // Optional: For relationships
  company?: Company | null;
}