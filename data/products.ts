export type ProductStatus = "Draft" | "Submitted" | "Published";

export type ProductVersion = {
  version: string;
  date: string;
  status: ProductStatus;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  producer: string;
  status: ProductStatus;
  updatedAt: string;
  declaredBy: string;
  evidenceCount: number;
  versions: ProductVersion[];
};

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Turmeric Powder",
    category: "Spices",
    producer: "Sri Farms Pvt Ltd",
    status: "Published",
    updatedAt: "2024-10-12",
    declaredBy: "Sri Farms Pvt Ltd",
    evidenceCount: 3,
    versions: [
      {
        version: "v1",
        date: "2024-09-01",
        status: "Draft",
      },
      {
        version: "v2",
        date: "2024-10-12",
        status: "Published",
      },
    ],
  },
  {
    id: "2",
    name: "Cold Pressed Coconut Oil",
    category: "Oils",
    producer: "GreenRoots Collective",
    status: "Submitted",
    updatedAt: "2024-10-05",
    declaredBy: "GreenRoots Collective",
    evidenceCount: 1,
    versions: [
      {
        version: "v1",
        date: "2024-10-01",
        status: "Draft",
      },
      {
        version: "v2",
        date: "2024-10-05",
        status: "Submitted",
      },
    ],
  },
  {
    id: "3",
    name: "Stone Ground Millet Flour",
    category: "Grains",
    producer: "Annapurna Foods",
    status: "Draft",
    updatedAt: "2024-09-28",
    declaredBy: "Annapurna Foods",
    evidenceCount: 0,
    versions: [
      {
        version: "v1",
        date: "2024-09-28",
        status: "Draft",
      },
    ],
  },
];
