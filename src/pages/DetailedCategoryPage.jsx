import { categories } from "@/data/mockData";
import { Link } from "react-router-dom";

const DetailedCategoryPage = () => {
  return (
    <div className="container py-6">

      {/* Header */}
      <h1 className="font-display text-2xl font-bold mb-6">
        Categories
      </h1>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.id}`}
            className="flex flex-col items-center justify-center p-4 rounded-xl border hover:shadow-md transition-all bg-background"
          >
            <img
              src={cat.icon}
              alt={cat.name}
              className="w-12 h-12 object-contain mb-2 transform scale-150 md:scale-175"
            />
            <p className="text-sm font-medium text-center">
              {cat.name}
            </p>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default DetailedCategoryPage;