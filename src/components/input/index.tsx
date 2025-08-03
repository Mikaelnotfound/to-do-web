interface InputProps {
  type?: string;
  id?: string;
  placeholder?: string;
  required?: boolean;
  width?: string;
}
export default function Input({
  type = "text",
  id = "",
  placeholder = "Enter text",
  required = false,
  width = "w-full",
}: InputProps) {
  return (
    <input 
      type={type}
      id={id}
      placeholder={placeholder}
      className={` rounded-md p-2 focus:outline-none focus:ring-2 shadow-black ${width}`}
      {...(required && { required: true })}
    />
  );
}