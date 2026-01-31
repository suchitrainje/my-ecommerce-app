import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function CartPage() {
  const { data: cart, mutate } = useSWR("/api/cart", fetcher);

  if (!cart) return <p>Loading...</p>;

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  async function removeItem(productId) {
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    mutate();
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      {cart.items.map((item) => (
        <div
          key={item.productId}
          data-testid={`cart-item-${item.productId}`}
          className="border p-4 mb-2"
        >
          <h2>{item.product.name}</h2>
          <p>₹{item.product.price}</p>

          <input
            type="number"
            value={item.quantity}
            readOnly
            data-testid={`quantity-input-${item.productId}`}
            className="border p-1 w-16"
          />

          <button
            data-testid={`remove-item-button-${item.productId}`}
            onClick={() => removeItem(item.productId)}
            className="ml-4 text-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 data-testid="cart-total" className="font-bold mt-4">
        Total: ₹{total}
      </h2>
    </div>
  );
}
