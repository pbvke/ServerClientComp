import AddToCartButton from './add-to-cart-button';

const products: Record<string, { name: string; price: number }> = {
  '1': { name: 'Ноутбук', price: 75000 },
  '2': { name: 'Мышь', price: 1500 },
};

async function getProduct(id: string) {
  return products[id] ?? null;
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return <main><h1>Товар не найден</h1></main>;
  }

  return (
    <main>
      <h1>{product.name}</h1>
      <p>Цена: {product.price} ₽</p>
      <AddToCartButton />
    </main>
  );
}
