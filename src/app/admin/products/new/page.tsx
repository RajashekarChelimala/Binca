import { ProductForm } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 tracking-tight">
          Create New Product
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Add an imported meat cut or commercial food product with full bilingual specifications.
        </p>
      </div>

      <ProductForm />
    </div>
  );
}
