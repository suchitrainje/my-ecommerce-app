import prisma from "../../lib/prisma";

export async function getServerSideProps(context) {
  const { id } = context.params;

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return { notFound: true };
  }

  return {
    props: { product },
  };
}

export default function ProductPage({ product }) {
  return (
    <div className="p-6">
      <h1 data-testid="product-name" className="text-2xl font-bold">
        {product.name}
      </h1>

      <img src={product.imageUrl} alt="" className="my-4" />

      <p data-testid="product-description">{product.description}</p>

      <p data-testid="product-price" className="font-bold mt-2">
        ₹{product.price}
      </p>

      <button
        data-testid="add-to-cart-button"
        className="mt-4 bg-black text-white px-4 py-2"
      >
        Add to Cart
      </button>
    </div>
  );
}
