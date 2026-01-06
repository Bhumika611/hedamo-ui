type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Search product disclosures"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full md:w-64 border rounded-md px-4 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-900
    placeholder:text-gray-400
    bg-white
    border border-gray-300"
    />
  );
}
