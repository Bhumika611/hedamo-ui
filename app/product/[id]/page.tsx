import { products } from "@/data/products";
import StatusBadge from "@/components/StatusBadge";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetail({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (p) => p.id === id
  );

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto p-6 mt-6 text-gray-600">
        Product disclosure not found.
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-6 mt-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {product.name}
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            {product.category} • {product.producer}
          </p>
        </div>
        <StatusBadge status={product.status} />
      </div>

      {/* Disclosure Summary */}
      <section className="mt-8">
        <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
          Disclosure Summary
        </h2>

        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <p>
            <span className="text-gray-500">Declared by:</span>{" "}
            {product.declaredBy}
          </p>
          <p>
            <span className="text-gray-500">Last updated:</span>{" "}
            {product.updatedAt}
          </p>
          <p>
            <span className="text-gray-500">Evidence attached:</span>{" "}
            {product.evidenceCount}
          </p>
        </div>
      </section>

      {/* Version History */}
      <section className="mt-10">
        <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
          Version History
        </h2>

        <div className="mt-4 border rounded-lg divide-y">
          {product.versions.map((v) => (
            <div
              key={v.version}
              className="flex items-center justify-between px-4 py-3 text-sm"
            >
              <div>
                <p className="font-medium">{v.version}</p>
                <p className="text-gray-500">{v.date}</p>
              </div>
              <StatusBadge status={v.status} />
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mt-10">
        <div className="border-l-4 border-gray-300 bg-gray-50 p-4 text-sm text-gray-700">
          This page presents producer-declared information; it is not
          certification or verification.
        </div>
      </section>
    </main>
  );
}
