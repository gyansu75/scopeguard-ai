export default function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-4 border border-gray-400 bg-gray-50">
      <h2 className="font-bold">{title}</h2>
      <p className="mt-1 text-sm text-gray-700">{text}</p>
    </div>
  );
}