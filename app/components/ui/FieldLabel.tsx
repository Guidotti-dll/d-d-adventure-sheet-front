export default function FieldLabel({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-base text-slate-100">
        {label}
        {required && <span className="ml-1 text-[#f05245]">*</span>}
      </span>
      {children}
    </label>
  );
}
