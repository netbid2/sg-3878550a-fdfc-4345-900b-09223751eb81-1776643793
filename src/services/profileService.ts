import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];

export const profileService = {
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    console.log("getProfile:", { data, error });
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Partial<Profile>) {
    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", userId)
      .select()
      .single();

    console.log("updateProfile:", { data, error });
    if (error) throw error;
    return data;
  },

  async getBalance(userId: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select("balance")
      .eq("id", userId)
      .single();

    console.log("getBalance:", { data, error });
    if (error) throw error;
    return data.balance;
  },

  async addFunds(userId: string, amount: number) {
    // Get current balance
    const profile = await this.getProfile(userId);
    const newBalance = Number(profile.balance) + amount;

    // Update balance
    const { data: updatedProfile, error: updateError } = await supabase
      .from("profiles")
      .update({ balance: newBalance })
      .eq("id", userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Record transaction
    const { error: transactionError } = await supabase
      .from("transactions")
      .insert({
        user_id: userId,
        type: "deposit",
        amount,
        description: "Funds added to wallet",
        balance_after: newBalance,
      });

    if (transactionError) throw transactionError;

    return updatedProfile;
  },

  async deductBalance(userId: string, amount: number, description: string) {
    // Get current balance
    const profile = await this.getProfile(userId);
    const currentBalance = Number(profile.balance);

    if (currentBalance < amount) {
      throw new Error("Insufficient balance");
    }

    const newBalance = currentBalance - amount;

    // Update balance
    const { data: updatedProfile, error: updateError } = await supabase
      .from("profiles")
      .update({ balance: newBalance })
      .eq("id", userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Record transaction
    const { error: transactionError } = await supabase
      .from("transactions")
      .insert({
        user_id: userId,
        type: "purchase",
        amount: -amount,
        description,
        balance_after: newBalance,
      });

    if (transactionError) throw transactionError;

    return updatedProfile;
  },
};