import prisma from "../lib/prisma";
import Link from "next/link";

export async function getServerSideProps(context) {
  const { q = "", page = 1 } = context.query;
  const productsPerPage = 12;
  const skip = (Number(page) - 1) * productsPerPage;

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ],
    },
    skip,
    take: productsPerPage,
  });

  return {
    props: {
      products,
      page: Number(page),
      q,
    },
  };
}

export default function Home({ products, page, q }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <form method="GET">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search products"
          data-testid="search-input"
          className="border p-2 mr-2"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-black text-white px-4 py-2"
        >
          Search
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {products.map((product) => (
          <div
            key={product.id}
            data-testid={`product-card-${product.id}`}
            className="border p-4"
          >
            <img src={product.imageUrl} alt="" />
            <h2 className="font-bold">{product.name}</h2>
            <p>₹{product.price}</p>

            <Link href={`/products/${product.id}`}>
              <button className="underline">View</button>
            </Link>

            <button
              data-testid={`add-to-cart-button-${product.id}`}
              className="block mt-2 bg-blue-600 text-white px-2 py-1"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-4">
        {page > 1 && (
          <Link href={`/?q=${q}&page=${page - 1}`}>
            <button data-testid="pagination-prev">Previous</button>
          </Link>
        )}

        <Link href={`/?q=${q}&page=${page + 1}`}>
          <button data-testid="pagination-next">Next</button>
        </Link>
      </div>
    </div>
  );
}
