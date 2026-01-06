import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b bg-gray-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <Link href="/">
            <h1 className="text-lg font-semibold tracking-tight">
              Hedamo
            </h1>
          </Link>
          <p className="text-xs text-gray-500">
            Structured product disclosures
          </p>
        </div>

        <div className="text-sm text-gray-600">
          Disclosure system
        </div>
      </div>
    </header>
  );
}
