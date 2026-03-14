"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { Minus, Plus, ShoppingBag, ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const addItem = useCart((state) => state.addItem);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const [{ data: productData }, { data: { user: userData } }] = await Promise.all([
        supabase.from("products").select("*").eq("id", id).single(),
        supabase.auth.getUser()
      ]);
      setProduct(productData);
      setUser(userData);
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addItem(product!);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B4513]" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[#8B4513] mb-4">Product not found</h1>
        <Link href="/catalog"><Button>Back to Catalog</Button></Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12">
      <div className="max-w-7xl mx-auto px-4">
        <Link href="/catalog" className="inline-flex items-center text-[#8B4513] mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4 mr-2" />Back to Catalog
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-soft">
            <Image src={product.image_url} alt={product.name} fill className="object-cover" />
          </div>

          <div className="flex flex-col justify-center">
            <div className="text-sm text-[#8B4513] uppercase mb-2">{product.category}</div>
            <h1 className="text-4xl font-serif font-bold text-[#8B4513] mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-[#5D3A1A] mb-6">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

            {user && (
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border border-[#F5EDE4] rounded-lg">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-[#FDF8F3]">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-[#FDF8F3]">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              className="w-full"
            >
              {!user ? (
                <>
                  <Lock className="w-5 h-5 mr-2" />
                  Login to Add to Cart
                </>
              ) : product.in_stock ? (
                <>
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </>
              ) : (
                "Out of Stock"
              )}
            </Button>

            {!user && (
              <p className="mt-4 text-sm text-gray-500 text-center">
                Please <Link href="/login" className="text-[#8B4513] underline">login</Link> or <Link href="/signup" className="text-[#8B4513] underline">create an account</Link> to add items to your cart.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}