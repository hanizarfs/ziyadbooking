import { getProducts } from "@/lib/api";
import Image from "next/image";
import { Product } from "@/src/types/product";
import NavbarHero from "@/components/layout/NavbarHero";
import Footer from "@/components/layout/Footer";

export default async function LandingPage() {
  const res = await getProducts();
  const products: Product[] = res?.data?.data || [];

  return (
    <div className="min-h-screen bg-zinc-50">
      <NavbarHero products={products} />
      <main className="max-w-7xl mx-auto px-4 py-10">
        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-8 text-center">
          Produk Terbaru
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden group"
            >
              {/* IMAGE */}
              <div className="relative w-full h-56 bg-gray-100">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw,
                          (max-width: 1200px) 50vw,
                          25vw"
                  className="object-cover"
                />

                {/* DISKON */}
                {product.diskon !== "0" && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{product.diskon}%
                  </span>
                )}

                {/* PREORDER */}
                {product.preorder && (
                  <span className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                    Preorder
                  </span>
                )}
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col gap-2">
                {/* NAME */}
                <h2 className="text-sm font-semibold line-clamp-2 min-h-10">
                  {product.name}
                </h2>

                {/* PRICE */}
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-green-600">
                    {product.final_price_formatted}
                  </span>

                  {product.diskon !== "0" && (
                    <span className="text-sm line-through text-gray-400">
                      {product.price_formatted}
                    </span>
                  )}
                </div>

                {/* STOCK */}
                <p className="text-xs text-gray-500">
                  Stok: {product.sisastok}
                </p>

                {/* BUTTON */}
                <button className="mt-2 bg-black text-white text-sm py-2 rounded-lg hover:bg-gray-800 transition">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      {/* <Footer /> */}

    </div>
  );
}