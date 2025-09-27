import { useEffect, useState } from "react";

const Categories = () => {
  const [categories, setCategories] = useState<{ name: string; url: string }[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://dummyjson.com/products/categories"
        );
        if (!response.ok) throw new Error("Failed to fetch categories");
        const data = await response.json();
        setCategories(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="flex overflow-x-auto py-4 gap-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-32 h-12 bg-gray-200 rounded-lg animate-pulse"
          ></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-600 bg-red-50 rounded-lg">
        <i className="fa fa-exclamation-triangle mr-2"></i>
        Error: {error}
      </div>
    );
  }

  // Format category names to be more readable
  const formatCategoryName = (name: string) => {
    return name
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="w-full">
      {/* Categories Scroll Container - Completely hidden scrollbar */}
      <div className="flex overflow-x-auto py-4 gap-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="flex-shrink-0 px-6 py-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer hover:border-[#e94560] hover:bg-[#e94560] hover:text-white group"
          >
            <span className="text-sm font-medium text-gray-700 group-hover:text-white whitespace-nowrap">
              {formatCategoryName(cat.name)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
