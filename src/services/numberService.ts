import { supabase } from "@/integrations/supabase/client";
import { profileService } from "./profileService";
import type { Database } from "@/integrations/supabase/types";

export type NumberRecord = Database["public"]["Tables"]["numbers"]["Row"];

export const numberService = {
  async purchaseNumber(
    userId: string,
    service: string,
    phoneNumber: string,
    price: number
  ) {
    // Deduct balance first
    await profileService.deductBalance(
      userId,
      price,
      `Purchased ${service} number`
    );

    // Create number record with 10 minute expiry
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    const { data, error } = await supabase
      .from("numbers")
      .insert({
        user_id: userId,
        service,
        phone_number: phoneNumber,
        price,
        status: "active",
        expires_at: expiresAt.toISOString(),
      })
      .select()
      .single();

    console.log("purchaseNumber:", { data, error });
    if (error) throw error;
    return data;
  },

  async getActiveNumbers(userId: string) {
    const { data, error } = await supabase
      .from("numbers")
      .select("*")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false });

    console.log("getActiveNumbers:", { data, error });
    if (error) throw error;
    return data || [];
  },

  async updateOTP(numberId: string, otp: string) {
    const { data, error } = await supabase
      .from("numbers")
      .update({ otp })
      .eq("id", numberId)
      .select()
      .single();

    console.log("updateOTP:", { data, error });
    if (error) throw error;
    return data;
  },

  async cancelNumber(numberId: string) {
    const { data, error } = await supabase
      .from("numbers")
      .update({ status: "cancelled" })
      .eq("id", numberId)
      .select()
      .single();

    console.log("cancelNumber:", { data, error });
    if (error) throw error;
    return data;
  },

  async expireNumber(numberId: string) {
    const { data, error } = await supabase
      .from("numbers")
      .update({ status: "expired" })
      .eq("id", numberId)
      .select()
      .single();

    console.log("expireNumber:", { data, error });
    if (error) throw error;
    return data;
  },
};