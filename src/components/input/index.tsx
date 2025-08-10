interface InputProps {
  label?: string;
  type?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  width?: string;
  value?: string | number | readonly string[] | undefined;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function Input({
  label = "",
  type = "text",
  id = "",
  name = "",
  placeholder = "Enter text",
  required = false,
  width = "w-full",
  value = "",
  onChange,
}: InputProps) {
  return (
    <>
      <label htmlFor={id} className="block text-lg font-bold text-gray-700 mt-4">
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={` rounded-md p-2 focus:outline-none focus:ring-2 shadow-black ${width}`}
        {...(required && { required: true })}
      />
    </>
  );
}