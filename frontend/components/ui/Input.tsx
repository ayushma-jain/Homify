import type { ChangeEvent } from "react";

type InputProps = {
  type?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
   disabled?:  boolean;
};

export default function Input({
  type = "text",
  id,
  name,
  placeholder,
  value,
  onChange,
  disabled,
}: InputProps) {
  return (
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
       disabled={disabled}
      placeholder={placeholder}
      className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-gray-200"
    />
  );
}