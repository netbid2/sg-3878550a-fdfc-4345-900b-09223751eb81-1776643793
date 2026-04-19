-- Add balance to existing profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS balance DECIMAL(10, 2) DEFAULT 0.00 NOT NULL;

-- Update trigger to include balance
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, balance) 
  VALUES (NEW.id, NEW.email, 0.00) 
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- Create numbers table for purchased numbers
CREATE TABLE IF NOT EXISTS public.numbers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  service TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  otp TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create transactions table for balance tracking
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('deposit', 'purchase', 'refund')),
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  balance_after DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on new tables
ALTER TABLE public.numbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Numbers RLS policies
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'numbers' AND policyname = 'select_own_numbers') THEN
    CREATE POLICY "select_own_numbers" ON public.numbers FOR SELECT USING (auth.uid() = user_id);
    CREATE POLICY "insert_own_numbers" ON public.numbers FOR INSERT WITH CHECK (auth.uid() = user_id);
    CREATE POLICY "update_own_numbers" ON public.numbers FOR UPDATE USING (auth.uid() = user_id);
    CREATE POLICY "delete_own_numbers" ON public.numbers FOR DELETE USING (auth.uid() = user_id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'transactions' AND policyname = 'select_own_transactions') THEN
    CREATE POLICY "select_own_transactions" ON public.transactions FOR SELECT USING (auth.uid() = user_id);
    CREATE POLICY "insert_own_transactions" ON public.transactions FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;