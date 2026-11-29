export type LanguageCode = "en-IN" | "ta-IN" | "hi-IN" | "te-IN" | "kn-IN" | "ml-IN";

export type TransactionType = "CREDIT" | "REPAYMENT";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  priorityTested: boolean;
}

export interface Customer {
  customer_id: string;
  name: string;
  phone?: string;
  total_credit: number;
  total_repaid: number;
  outstanding_balance: number;
  created_at: string;
}

export interface Transaction {
  transaction_id: string;
  customer_id: string;
  customer_name: string;
  transaction_type: TransactionType;
  amount: number;
  description: string;
  transaction_date: string;
  created_at: string;
}

export interface HealthStatus {
  status: string;
  service: string;
  environment: string;
  database: string;
}
