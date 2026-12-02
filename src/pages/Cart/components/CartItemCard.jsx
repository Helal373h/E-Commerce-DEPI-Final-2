import React from "react";
import { useNavigate } from "react-router-dom";

const CartItemCard = ({ item, onUpdateQuantity, onRemove }) => {
  const navigate = useNavigate();
  const itemSubtotal = (item.price * item.quantity).toFixed(2);

const handleOpenProduct = () => {
  navigate(`/product/${item.id}`, { state: { product: item } });
};

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs transition-all hover:border-slate-300">
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4">
        <div className="sm:col-span-6 flex items-start gap-4 min-w-0">
          <div
            onClick={handleOpenProduct}
            className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70 cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            {item.imageBadge && (
              <span
                className={`absolute bottom-1.5 left-1.5 right-1.5 text-center text-[10px] font-bold tracking-wider uppercase py-0.5 px-1.5 rounded ${item.imageBadgeColor}`}
              >
                {item.imageBadge}
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between min-w-0 flex-1">
            <span className="text-xs font-bold tracking-widest uppercase text-[#2563eb] mb-1 truncate">
              {item.collectionTag}
            </span>

            <h3
              onClick={handleOpenProduct}
              className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug uppercase cursor-pointer hover:text-[#2563eb] transition-colors break-words"
            >
              {item.title}
            </h3>

            <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-slate-500">
              {item.size && (
                <span>
                  Size: <strong className="text-slate-800">{item.size}</strong>
                </span>
              )}
              {item.size && item.color && <span className="text-slate-300">•</span>}
              {item.color && (
                <span>
                  Color: <strong className="text-slate-800">{item.color}</strong>
                </span>
              )}
            </div>

            {item.materialBadge && (
              <span className="inline-block w-fit mt-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
                {item.materialBadge}
              </span>
            )}
          </div>
        </div>

        <div className="sm:col-span-3 flex justify-start sm:justify-center items-center pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div className="inline-flex items-center border border-slate-200 rounded-xl bg-white h-10 px-1.5">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-base text-slate-600 hover:text-slate-900 disabled:opacity-30 cursor-pointer font-bold"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-extrabold text-slate-900">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-base text-slate-600 hover:text-slate-900 cursor-pointer font-bold"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <div className="sm:col-span-3 flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <span
            className={`text-lg sm:text-xl font-black ${
              item.originalPrice ? "text-[#2563eb]" : "text-slate-900"
            }`}
          >
            ${itemSubtotal}
          </span>

          {item.originalPrice && (
            <span className="text-xs sm:text-sm text-slate-400 line-through">
              ${(item.originalPrice * item.quantity).toFixed(2)}
            </span>
          )}

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="sm:mt-2 text-slate-400 hover:text-red-500 transition-colors cursor-pointer text-sm p-1"
            title="Remove item"
            aria-label="Remove item"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;