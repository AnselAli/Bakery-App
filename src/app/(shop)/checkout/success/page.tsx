import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { redirect } from "next/navigation";

export default async function SuccessPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ session_id: string }> // ← Change to Promise
}) {
  const params = await searchParams; // ← Await it
  const sessionId = params.session_id; // ← Now access it
  
  if (!sessionId) redirect("/catalog");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) redirect("/login");

  const { data: existing } = await supabase
    .from("orders")
    .select("*")
    .eq("stripe_session_id", sessionId)
    .single();

  if (!existing) {
    const stripe = await import("stripe").then(
      (mod) => new mod.default(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" })
    );
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    
    if (session.payment_status === "paid") {
      await supabase.from("orders").insert({
        user_id: user.id,
        total_price: (session.amount_total || 0) / 100,
        status: "completed",
        stripe_session_id: sessionId,
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
        <h1 className="text-3xl font-serif font-bold text-[#8B4513] mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">Thank you for your order. We've sent a confirmation to {user.email}.</p>
        <Link href="/catalog"><Button>Continue Shopping</Button></Link>
      </div>
    </div>
  );
}