import {Company} from "@/app/interfaces/company";

export interface Product {
  id: number;
  name?: string | null;
  comment?: string | null;
  quantity?: number | null;
  created_at?: string | null; // ISO timestamp string
  updated_at?: string | null; // ISO timestamp string
  company_id: number | null;

  company?: Company | null;
}