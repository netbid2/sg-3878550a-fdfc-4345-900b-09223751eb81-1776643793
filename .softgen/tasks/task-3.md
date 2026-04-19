---
title: User authentication and wallet balance system
status: done
priority: urgent
type: feature
tags: [auth, database, wallet, supabase]
created_by: agent
created_at: 2026-04-19T23:50:00Z
position: 3
---

## Notes
Implement complete authentication system with Supabase. Users can signup/login with email/password. Each user has a wallet balance (default $0.00) stored in profiles table. When purchasing a number, the service price is automatically deducted from their balance.

## Checklist
- [x] Create profiles table with id, email, balance (default 0.00)
- [x] Create numbers table for purchased numbers with user_id FK
- [x] Create transactions table for balance tracking
- [x] Set up RLS policies (T1 - private user data)
- [x] Create auto-profile trigger on signup
- [x] Build profileService for balance management
- [x] Build numberService for number purchases with balance deduction
- [x] Create AuthModal component for signup/login
- [x] Update Navigation with auth state and sign out
- [x] Protect dashboard route (redirect if not authenticated)
- [x] Update DashboardSidebar to show real balance with Add Funds button
- [x] Update ServiceSearch with real purchase flow and balance checks
- [x] Update ActiveNumbersTable to load real data from database
- [x] Add countdown timer auto-expiration
- [x] Add OTP simulation and display

## Acceptance
- User can signup and login with email/password
- New users start with $0.00 balance
- Users can add funds to their wallet
- Purchasing a number deducts price from balance
- Insufficient balance shows error and prompts to add funds
- Active numbers display with real-time countdown and OTP
- All user data is protected with RLS policies