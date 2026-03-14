"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { ShoppingBag, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

const categories = ["all", "bread", "cakes", "cookies", "pastries"];

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const addItem = useCart((state) => state.addItem);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const [{ data }, { data: { user: userData } }] = await Promise.all([
        supabase.from("products").select("*").order("created_at", { ascending: false }),
        supabase.auth.getUser()
      ]);
      setProducts(data || []);
      setUser(userData);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleAddToCart = (product: Product) => {
    if (!user) {
      router.push("/login");
      return;
    }
    addItem(product);
  };

  const filteredProducts = category === "all" 
    ? products 
    : products.filter((p) => p.category === category);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B4513]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-[#8B4513] mb-4">
            Our Collection
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our selection of artisan breads, pastries, cakes, and cookies.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                category === cat
                  ? "bg-[#8B4513] text-white"
                  : "bg-white text-[#5D3A1A] border border-[#F5EDE4] hover:bg-[#F5EDE4]"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-lg transition-shadow"
              >
                <Link
                  href={`/products/${product.id}`}
                  className="block relative aspect-square overflow-hidden"
                >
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
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#8B4513]">
                      ${product.price.toFixed(2)}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product)}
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}