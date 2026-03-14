"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { ShoppingBag, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    checkUser();
  }, []);

  const handleAddToCart = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    addItem(product);
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      
      <div className="p-6">
        <div className="text-xs text-[#8B4513] uppercase tracking-wide mb-2">
          {product.category}
        </div>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold text-[#5D3A1A] mb-2 hover:text-[#8B4513]">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[#8B4513]">
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.in_stock}
          >
            {user ? (
              <>
                <ShoppingBag className="w-4 h-4 mr-2" />
                {product.in_stock ? "Add" : "Out of Stock"}
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Login to Add
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};