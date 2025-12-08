import { useParams } from "react-router-dom";

export function ProductPage() {
  const { id } = useParams();
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold">Product Detail - {id}</h2>
      <p className="text-gray-600">Details about the book will go here.</p>
    </div>
  );
}