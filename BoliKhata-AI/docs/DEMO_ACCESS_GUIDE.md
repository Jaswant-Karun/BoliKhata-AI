# BoliKhata AI — Judge Demo Access Guide

## One-Click Demo Entry
Click **Explore Live Demo** on the Landing Page (`/`) or Login/Signup (`/auth`).
The frontend calls `POST /api/v1/auth/demo`, which idempotently seeds an isolated demo tenant in MongoDB (`usr_demo_bolikhata` — **BoliKhata Demo Store**) and issues a JWT session.

## Seeded Demo Customers (MongoDB)
- **Ravi:** ₹1,000 credit − ₹200 repayment = **₹800 outstanding**
- **Kumar:** ₹650 credit = **₹650 outstanding**
- **Priya:** ₹450 credit − ₹150 repayment = **₹300 outstanding**
- **Suresh:** ₹500 credit − ₹500 repayment = **₹0 (Settled)**
- **Meena:** ₹350 credit = **₹350 outstanding**

## Demo Controls & Isolation
- A persistent **DEMO MODE** banner appears across `/app/*`.
- **Demo Guide** reopens the 4-step walkthrough on `/app`.
- **Reset Demo Data** (`POST /api/v1/auth/demo/reset`, restricted to `is_demo == true`) resets only `usr_demo_bolikhata` records after confirmation.
