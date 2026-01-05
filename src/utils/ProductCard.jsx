import {
  Heart,
  Minus,
  Plus,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
export const ProductCard = ({ product }) => (
  <div className="min-w-[80%] sm:min-w-[45%] bg-white border border-gray-50 rounded-[1rem] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl transition-all">
    <div className="flex justify-between items-start mb-2">
      <span className="bg-[#86BC42] text-white text-[10px] font-bold px-2 py-1 rounded-md">
        -{product.price.discount_percentage}%
      </span>
      <button className="p-2 rounded-full border border-gray-100 text-slate-400">
        <Heart size={16} />
      </button>
    </div>

    <div className="h-36 flex items-center justify-center mb-4">
      <img
        src={product.images[0]}
        alt={product.product_name}
        className="max-h-full object-contain"
      />
    </div>

    <h3 className="text-slate-800 font-bold text-sm h-12 line-clamp-2">
      {product.product_name}
    </h3>

    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
      <span>{product.quantity} UNIT</span>
      <Star size={12} className="fill-orange-400 text-orange-400" />
      <span className="text-slate-700">5</span>
    </div>

    <span className="block text-xl font-bold text-slate-800 mt-2">
      ${product.price.actual_price}
    </span>
    <div className="flex items-center justify-between pt-3">
      <div className="flex items-center">
        <button className="p-1 text-slate-400 border border-gray-300 rounded-md">
          <Minus size={12} />
        </button>
        <span className="px-2 text-xs md:text-sm font-bold">1</span>
        <button className="p-1 text-slate-400 border border-gray-300 rounded-md">
          <Plus size={12} />
        </button>
      </div>

      <button className="mt-4 text-lg font-rergular text-slate-500">
        Add to Cart
      </button>
    </div>
  </div>
);
