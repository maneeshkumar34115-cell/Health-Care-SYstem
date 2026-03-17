import { ShoppingCart, Star, Shield, Truck } from 'lucide-react';

/**
 * Premium pharmacy medicine card with discount badge, pricing, and add-to-cart.
 */
export default function MedicineCard({ medicine }) {
  const {
    name,
    mg,
    company,
    description,
    price,
    mrp,
    discount,
    category,
    image,
    rating,
    inStock,
    deliveryInfo,
  } = medicine;

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col p-4">
      {/* Image Section */}
      <div className="relative w-full h-[150px] rounded-xl overflow-hidden shadow-sm mb-[10px]">
        <img
          src={image || "https://via.placeholder.com/300x150?text=Medicine"}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x150?text=Medicine';
          }}
        />

        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-rose-500 text-white text-[11px] font-extrabold px-2 py-1 rounded-md shadow-md shadow-red-200/50 dark:shadow-none">
            {discount}
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm text-[10px] font-bold text-slate-700 dark:text-slate-300 px-2 py-1 rounded-md uppercase tracking-wider shadow-sm border border-slate-200/50 dark:border-slate-600/50">
          {category}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1">
        {/* Company */}
        <span className="text-[11px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1">
          {company}
        </span>

        {/* Name + Dosage */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-0.5 group-hover:text-primary-600 transition-colors">
          {name}
          <span className="ml-1.5 text-sm font-semibold text-slate-400 dark:text-slate-500">{mg}</span>
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
          {description}
        </p>

        {/* Rating + Stock */}
        <div className="flex items-center gap-3 mb-4">
          {rating && (
            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-md">
              <Star className="w-3.5 h-3.5 text-amber-500" fill="currentColor" />
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">{rating}</span>
            </div>
          )}
          {inStock !== false && (
            <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <Shield className="w-3 h-3" />
              <span className="text-[11px] font-semibold">In Stock</span>
            </div>
          )}
          {deliveryInfo && (
            <div className="flex items-center gap-1 text-slate-400">
              <Truck className="w-3 h-3" />
              <span className="text-[11px] font-medium">{deliveryInfo}</span>
            </div>
          )}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + Add Button */}
        <div className="flex items-end justify-between pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-auto">
          <div className="flex flex-col">
            {mrp && mrp > price && (
              <span className="text-xs text-slate-400 line-through font-medium">
                MRP ₹{mrp.toFixed(2)}
              </span>
            )}
            <span className="text-xl font-black text-slate-900 dark:text-white">
              ₹{price.toFixed(2)}
            </span>
          </div>

          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 active:scale-95 text-white font-bold rounded-xl transition-all shadow-md shadow-primary-200 dark:shadow-none text-sm">
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
