type Props = {
  status: "Draft" | "Submitted" | "Published";
};

export default function StatusBadge({ status }: Props) {
  const styles: Record<string, string> = {
    Draft:
      "bg-gray-100 text-gray-700 border border-gray-200",
    Submitted:
      "bg-amber-100 text-amber-800 border border-amber-200",
    Published:
      "bg-green-100 text-green-800 border border-green-200",
  };

  return (
    <span
      className={`
        inline-flex items-center
        px-2.5 py-1
        text-xs font-medium
        rounded-full
        ${styles[status]}
      `}
    >
      {status}
    </span>
  );
}
