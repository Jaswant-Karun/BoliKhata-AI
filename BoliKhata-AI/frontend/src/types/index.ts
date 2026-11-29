export type LanguageCode = "en-IN" | "ta-IN" | "hi-IN" | "te-IN" | "kn-IN" | "ml-IN";

export type TransactionType = "CREDIT" | "REPAYMENT";

export type BusinessCategory =
  | "Kirana Store"
  | "Street Vendor"
  | "Retail Shop"
  | "Wholesale"
  | "Services"
  | "Other";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  priorityTested: boolean;
}

export interface MerchantUser {
  user_id: string;
  name: string;
  email: string;
  business_name: string | null;
  business_category: BusinessCategory | null;
  preferred_language: LanguageCode;
  location: string | null;
  onboarding_completed: boolean;
  is_demo?: boolean;
  created_at: string;
}

export interface AuthTokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: MerchantUser;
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
  is_reversal?: boolean;
  reverses_transaction_id?: string | null;
  reversed_by_transaction_id?: string | null;
  transaction_date: string;
  created_at: string;
}

export interface HealthStatus {
  status: string;
  service: string;
  environment: string;
  database: string;
}
