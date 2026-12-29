type LabelProps = {
  htmlFor: string;
  text: string;
};

export default function Lable({
  htmlFor,
  text,
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-gray-700"
    >
      {text}
    </label>
  );
}