export default function Message({ text, success }: { text: string; success?: boolean }) {
  if (!text) return null;
  const color = success ? "border-green-700 text-green-700" : "border-red-600 text-red-600";
  return <p className={`border rounded px-3 py-2 mb-4 ${color}`}>{text}</p>;
}
