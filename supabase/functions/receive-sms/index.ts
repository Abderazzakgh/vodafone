import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface SMSPayload {
  from: string;
  message: string;
  timestamp?: string;
  user_id: string;
}

// دالة لاستخراج البيانات من رسالة فودافون كاش
function parseVodafoneCashSMS(message: string) {
  const data = {
    type: "",
    amount: 0,
    balance: 0,
    cumulativeTotal: 0,
    transactionNumber: "",
  };

  // استخراج نوع العملية
  if (message.includes("استلام") || message.includes("تم استلام")) {
    data.type = "استلام";
  } else if (message.includes("تحويل") || message.includes("تم تحويل")) {
    data.type = "تحويل";
  } else if (message.includes("استعلام")) {
    data.type = "استعلام";
  }

  // استخراج المبلغ
  const amountMatch = message.match(/(\d+(?:\.\d+)?)\s*جنيه/);
  if (amountMatch) {
    data.amount = parseFloat(amountMatch[1]);
  }

  // استخراج الرصيد الحالي
  const balanceMatch = message.match(/الرصيد الحالي[:\s]+(\d+(?:\.\d+)?)/i);
  if (balanceMatch) {
    data.balance = parseFloat(balanceMatch[1]);
  }

  // استخراج الإجمالي التراكمي
  const cumulativeMatch = message.match(/الإجمالي التراكمي[:\s]+(\d+(?:\.\d+)?)/i) ||
    message.match(/إجمالي[:\s]+(\d+(?:\.\d+)?)/i);
  if (cumulativeMatch) {
    data.cumulativeTotal = parseFloat(cumulativeMatch[1]);
  }

  // استخراج رقم العملية
  const transactionMatch = message.match(/رقم الموقف[:\s]+(\d+)/i) ||
    message.match(/(\d{10,})/);
  if (transactionMatch) {
    data.transactionNumber = transactionMatch[1];
  }

  return data;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const payload: SMSPayload = await req.json();
    
    console.log("Received SMS:", payload);

    // التحقق من وجود user_id
    if (!payload.user_id) {
      return new Response(
        JSON.stringify({ error: "user_id is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // استخراج البيانات من الرسالة
    const parsedData = parseVodafoneCashSMS(payload.message);

    // التحقق من وجود اشتراك نشط
    const { data: subscription, error: subscriptionError } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", payload.user_id)
      .eq("status", "active")
      .single();

    if (subscriptionError || !subscription) {
      console.log("No active subscription found");
      return new Response(
        JSON.stringify({ 
          error: "No active subscription",
          message: "يجب تفعيل اشتراك أولاً" 
        }),
        {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // التحقق من عدم تكرار الرسالة (باستخدام رقم العملية)
    if (parsedData.transactionNumber) {
      const { data: existingTransaction } = await supabase
        .from("transactions")
        .select("id")
        .eq("user_id", payload.user_id)
        .eq("transaction_number", parsedData.transactionNumber)
        .single();

      if (existingTransaction) {
        console.log("Duplicate transaction detected");
        return new Response(
          JSON.stringify({ 
            message: "Transaction already exists",
            duplicate: true 
          }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
    }

    // حفظ العملية في قاعدة البيانات
    const { data: transaction, error: insertError } = await supabase
      .from("transactions")
      .insert({
        user_id: payload.user_id,
        transaction_type: parsedData.type || "استعلام",
        amount: parsedData.amount,
        current_balance: parsedData.balance,
        cumulative_total: parsedData.cumulativeTotal,
        transaction_number: parsedData.transactionNumber,
        sms_content: payload.message,
        transaction_date: payload.timestamp || new Date().toISOString(),
      })
      .select()
      .single();

    if (insertError) {
      console.error("Insert error:", insertError);
      throw insertError;
    }

    console.log("Transaction saved successfully:", transaction);

    return new Response(
      JSON.stringify({
        success: true,
        message: "تم حفظ العملية بنجاح",
        transaction,
        parsed_data: parsedData,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Unknown error",
        details: "حدث خطأ أثناء معالجة الرسالة" 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
