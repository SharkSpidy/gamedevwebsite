import { useMemo, useState } from "react";
import PixelButton from "../components/PixelButton";
import PixelPanel from "../components/PixelPanel";
import PixelSprite from "../components/PixelSprite";
import { shopItems, type ShopCategory } from "../data/shop";

type Filter = "All" | ShopCategory;

interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export default function Store() {
  const [filter, setFilter] = useState<Filter>("All");
  const [cart, setCart] = useState<CartLine[]>([]);

  const visibleItems = useMemo(
    () =>
      filter === "All"
        ? shopItems
        : shopItems.filter((item) => item.category === filter),
    [filter]
  );

  const addToCart = (id: string, name: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.id === id);
      if (existing) {
        return prev.map((line) =>
          line.id === id ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...prev, { id, name, price, qty: 1 }];
    });
  };

  const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const itemCount = cart.reduce((sum, line) => sum + line.qty, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-display text-2xl text-crt mb-2">THE ARCADE SHOP</h1>
      <p className="font-body text-lg text-paper/70 mb-10 max-w-2xl">
        Games and merch, no microtransactions. Everything ships from one
        warehouse run by people who also make the games.
      </p>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* MAIN GRID */}
        <div className="flex-1">
          {/* Filter tabs */}
          <div className="flex gap-3 mb-8 flex-wrap">
            {(["All", "Games", "Merch"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-display text-[10px] px-4 py-2 border-2 ${
                  filter === f
                    ? "bg-crt text-void border-crt"
                    : "bg-transparent text-paper border-paper/40 hover:border-crt hover:text-crt"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {visibleItems.map((item) => (
              <PixelPanel key={item.id} className="p-5 flex flex-col" shadow="purple">
                <PixelSprite seed={item.id} className="w-full h-32 mb-4" />
                <span className="font-display text-[9px] text-purple-bright mb-2">
                  {item.category.toUpperCase()}
                </span>
                <h3 className="font-display text-xs text-paper mb-2">
                  {item.name}
                </h3>
                <p className="font-body text-base text-paper/70 mb-4 grow">
                  {item.blurb}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-sm text-amber">
                    ${item.price.toFixed(2)}
                  </span>
                  <PixelButton
                    variant="green"
                    className="text-[9px] px-3 py-2"
                    onClick={() => addToCart(item.id, item.name, item.price)}
                  >
                    Add to Cart
                  </PixelButton>
                </div>
              </PixelPanel>
            ))}
          </div>
        </div>

        {/* CART SIDEBAR */}
        <aside className="w-full lg:w-72 shrink-0">
          <PixelPanel className="p-5 sticky top-24" shadow="magenta">
            <h2 className="font-display text-xs text-magenta mb-4">
              CART ({itemCount})
            </h2>

            {cart.length === 0 ? (
              <p className="font-body text-base text-paper/60">
                Empty. Insert item to continue.
              </p>
            ) : (
              <ul className="space-y-3 mb-4">
                {cart.map((line) => (
                  <li key={line.id} className="font-body text-base flex justify-between gap-2">
                    <span className="text-paper/90">
                      {line.qty}x {line.name}
                    </span>
                    <span className="text-amber shrink-0">
                      ${(line.price * line.qty).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t-2 border-void pt-4 flex justify-between font-display text-xs text-paper mb-5">
              <span>TOTAL</span>
              <span className="text-amber">${total.toFixed(2)}</span>
            </div>

            <PixelButton
              variant="amber"
              className="w-full text-center text-[10px]"
              disabled={cart.length === 0}
            >
              Checkout
            </PixelButton>
          </PixelPanel>
        </aside>
      </div>
    </div>
  );
}
