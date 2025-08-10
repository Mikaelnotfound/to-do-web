interface SelectProps {
  label ?: string;
  options: { label: string; value: boolean }[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
  placeholder?: string;
}

export default function Select({
  label = "",
  options,
  value,
  onChange,
  id = "",
  placeholder = "Select an option",
}: SelectProps) {
  return (
    <>
    <label htmlFor={id} className="block text-lg font-bold text-gray-700 mt-4">
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 shadow-black"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value} className="text-md">
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
}
