type Props = {
  status: string;
  category: string;
  onStatusChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  onSortChange: (v: string) => void;
};

export default function Filters({
  status,
  category,
  onStatusChange,
  onCategoryChange,
  onSortChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {/* Status filter */}
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
  className="border rounded-md px-3 py-2 text-sm
             bg-white text-gray-900
             focus:outline-none focus:ring-2 focus:ring-blue-200"
>
        <option value="">All statuses</option>
        <option value="Draft">Draft</option>
        <option value="Submitted">Submitted</option>
        <option value="Published">Published</option>
      </select>

      {/* Category filter */}
      <select
        value={category}
        onChange={(e) => onStatusChange(e.target.value)}
  className="border rounded-md px-3 py-2 text-sm
             bg-white text-gray-900
             focus:outline-none focus:ring-2 focus:ring-blue-200"
>
        <option value="">All categories</option>
        <option value="Spices">Spices</option>
        <option value="Oils">Oils</option>
        <option value="Grains">Grains</option>
      </select>

      {/* Sort */}
      <select
        value={status}
  onChange={(e) => onStatusChange(e.target.value)}
  className="border rounded-md px-3 py-2 text-sm
             bg-white text-gray-900
             focus:outline-none focus:ring-2 focus:ring-blue-200"
>
        <option value="date">Sort by last updated</option>
        <option value="name">Sort by name</option>
      </select>
    </div>
  );
}
