import { notFound } from 'next/navigation';
import { connectToDatabase } from '@/lib/db';
import { Product } from '@/models/Product';
import { ProductForm } from '@/components/admin/ProductForm';

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  await connectToDatabase();
  const product = await Product.findById(id).lean();

  if (!product) {
    notFound();
  }

  const initialData = JSON.parse(JSON.stringify(product));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 tracking-tight">
          Edit Product: {initialData.name.en}
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Update specifications, storage conditions, images, and translations.
        </p>
      </div>

      <ProductForm initialData={initialData} productId={id} />
    </div>
  );
}
