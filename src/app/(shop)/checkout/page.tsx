"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Loader2, Truck, Store } from "lucide-react"; // Added icons for flair

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");

  const subtotal = totalPrice();
  
  // Logic: Shipping is only applied if delivery is selected and subtotal < 50
  const shipping = deliveryMethod === "delivery" ? (subtotal > 50 ? 0 : 5.99) : 0;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Pass deliveryMethod to your backend if you need to handle it in Stripe/Database
        body: JSON.stringify({ items, deliveryMethod }), 
      });

      const { sessionId } = await response.json();
      
      clearCart();

      const stripe = await import("@stripe/stripe-js").then((mod) =>
        mod.loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      );
      await stripe?.redirectToCheckout({ sessionId });
    } catch (error) {
      alert("Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-serif font-bold text-[#8B4513] mb-8">Checkout</h1>

        {/* --- Delivery Method Toggle --- */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#8B4513] mb-4">How would you like your order?</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setDeliveryMethod("delivery")}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                deliveryMethod === "delivery" 
                ? "border-[#8B4513] bg-[#FDF8F3] text-[#8B4513]" 
                : "border-[#F5EDE4] text-gray-500 hover:border-[#D2B48C]"
              }`}
            >
              <Truck className="mb-2" />
              <span className="font-medium">Delivery</span>
            </button>
            <button
              onClick={() => setDeliveryMethod("pickup")}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                deliveryMethod === "pickup" 
                ? "border-[#8B4513] bg-[#FDF8F3] text-[#8B4513]" 
                : "border-[#F5EDE4] text-gray-500 hover:border-[#D2B48C]"
              }`}
            >
              <Store className="mb-2" />
              <span className="font-medium">Store Pickup</span>
            </button>
          </div>
        </div>

        {/* --- Order Summary --- */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#8B4513] mb-4">Order Summary</h2>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between py-2 text-gray-700">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          
          <div className="border-t border-[#F5EDE4] mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>{deliveryMethod === "pickup" ? "Pickup" : "Shipping"}</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-[#8B4513] pt-2">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6">
          <Button onClick={handleCheckout} disabled={loading || items.length === 0} className="w-full" size="lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              `Pay $${total.toFixed(2)}`
            )}
          </Button>
          {deliveryMethod === "pickup" && (
            <p className="text-center text-xs text-gray-500 mt-4">
              You will receive an email when your order is ready for pickup.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}