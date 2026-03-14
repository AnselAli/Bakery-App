"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";

export const Navbar = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // ← Add this
  const cart = useCart();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    setMounted(true); // ← Add this
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const total = cart.totalItems();

  return (
    <nav className="sticky top-0 z-50 bg-[#FDF8F3]/95 backdrop-blur-sm border-b border-[#F5EDE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-[#8B4513]">Sweet Delights</Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-[#5D3A1A] hover:text-[#8B4513]">Home</Link>
            <Link href="/catalog" className="text-[#5D3A1A] hover:text-[#8B4513]">Products</Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/cart" className="relative text-[#5D3A1A]">
              <ShoppingBag className="w-6 h-6" />
              {mounted && total > 0 && ( // ← Add mounted check
                <span className="absolute -top-2 -right-2 bg-[#8B4513] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {total}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-[#5D3A1A]">{user.email}</span>
                <button onClick={logout} className="text-sm text-[#5D3A1A] hover:text-[#8B4513]">Logout</button>
              </div>
            ) : (
              <Link href="/login"><User className="w-6 h-6 text-[#5D3A1A]" /></Link>
            )}
          </div>

          <button className="md:hidden text-[#8B4513]" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {mobileOpen && (
        <div className="md:hidden bg-[#FDF8F3] border-t border-[#F5EDE4] px-4 py-2">
          <Link href="/" className="block py-2" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/catalog" className="block py-2" onClick={() => setMobileOpen(false)}>Products</Link>
          <Link href="/cart" className="block py-2" onClick={() => setMobileOpen(false)}>Cart ({mounted ? total : 0})</Link>
          {user ? <button onClick={logout} className="block py-2 w-full text-left">Logout</button> : <Link href="/login" className="block py-2">Login</Link>}
        </div>
      )}
    </nav>
  );
};