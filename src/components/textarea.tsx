export default function Textarea(props: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <textarea
      value={props.value}
      onChange={props.onChange}
      className="w-full h-screen p-4 text-lg border-2 border-gray-300"
      placeholder="Type or paste text here..."
    />
  );
}
