"use client";

import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems } = useCart();
  const subtotal = totalPrice();
  const shipping = subtotal > 50 ? 0 : 5.99;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[#D4A574] mx-auto mb-4" />
          <h1 className="text-2xl font-serif font-bold text-[#8B4513] mb-2">Your cart is empty</h1>
          <Link href="/catalog"><Button size="lg">Start Shopping</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-serif font-bold text-[#8B4513] mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-soft p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">{totalItems()} Items</h2>
              <button onClick={clearCart} className="text-sm text-red-500">Clear Cart</button>
            </div>
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 py-6 border-b border-[#F5EDE4]">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-[#FDF8F3]">
                  <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-[#5D3A1A]">{item.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[#F5EDE4] rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-[#FDF8F3]"><Minus className="w-4 h-4" /></button>
                      <span className="px-3 py-2">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-[#FDF8F3]"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-[#8B4513]">${(item.price * item.quantity).toFixed(2)}</span>
                      <button onClick={() => removeItem(item.id)} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl shadow-soft p-6 h-fit">
            <h2 className="text-xl font-semibold text-[#8B4513] mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="border-t border-[#F5EDE4] pt-3 flex justify-between font-semibold text-lg">${(subtotal + shipping).toFixed(2)}</div>
            </div>
            <Link href="/checkout"><Button className="w-full" size="lg">Proceed to Checkout</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}