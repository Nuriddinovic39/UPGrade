import React, { useState } from "react";
import { FaTrash } from "react-icons/fa"; // Trash icon

export const CartModal = ({
  isOpen,
  onClose,
  cartItems,
  removeFromCart,
  updateQuantity,
  darkMode
}) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!isOpen) return null;

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex">

      {/* BACKDROP */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* FULLSCREEN MODAL */}
      <div
        className={
          (darkMode
            ? "bg-gray-900 text-white"
            : "bg-white text-black") +
          " relative z-50 w-full h-full p-8 overflow-y-auto"
        }
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Savat</h2>

          <button
            onClick={onClose}
            className="text-3xl font-bold hover:opacity-70"
          >
            ✕
          </button>
        </div>

        {/* EMPTY STATE */}
        {cartItems.length === 0 ? (
          <p className="opacity-70 text-xl text-center mt-20">
            Savat hozircha bo‘sh
          </p>
        ) : (
          <>
            <div className="grid gap-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-6"
                >
                  <img
                    src={item.img}
                    className="w-28 h-28 object-cover rounded"
                  />

                  <div className="flex-1 px-4">
                    <p className="font-semibold text-xl">{item.title}</p>

                    <p className="opacity-70 text-lg">
                      Narx: {item.price.toLocaleString()} UZS
                    </p>
                    <p className="font-medium text-lg">
                      Jami: {(item.price * item.quantity).toLocaleString()} UZS
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, Math.max(item.quantity - 1, 1))
                        }
                        className="px-3 py-1 bg-gray-300 rounded text-black text-xl"
                      >
                        -
                      </button>

                      <span className="px-3 py-1 border rounded text-xl">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-3 py-1 bg-gray-300 rounded text-black text-xl"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* DELETE BUTTON WITH ICON */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-red-500 font-bold text-lg hover:opacity-80"
                  >
                    <FaTrash /> O‘chirish
                  </button>
                </div>
              ))}

              {/* TOTAL PRICE */}
              <div className="mt-10 font-bold text-3xl">
                Umumiy summa: {totalPrice.toLocaleString()} UZS
              </div>
            </div>

            {/* PURCHASE BUTTON */}
            <button
              onClick={() => setCheckoutOpen(true)}
              className="mt-10 w-full bg-green-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-green-700"
            >
              Sotib olish
            </button>
          </>
        )}
      </div>

      {/* ======================= CHECKOUT MODAL ======================= */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[60] flex justify-center items-center">
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>

          <div
            className={
              (darkMode
                ? "bg-gray-800 text-white"
                : "bg-white text-black") +
              " relative w-96 p-6 rounded-xl shadow-xl z-50"
            }
          >
            <h2 className="text-2xl font-bold mb-4 text-center">
              Buyurtma ma'lumotlari
            </h2>

            {/* FORM */}
            <form className="grid gap-4">
              <input
                type="text"
                placeholder="Ismingiz"
                className="border p-2 rounded text-black"
                required
              />
              <input
                type="email"
                placeholder="Email (ixtiyoriy)"
                className="border p-2 rounded text-black"
              />
              <input
                type="text"
                placeholder="Telefon raqamingiz"
                className="border p-2 rounded text-black"
                required
              />
              <textarea
                placeholder="Qo'shimcha izoh (ixtiyoriy)"
                className="border p-2 rounded h-24 text-black"
              ></textarea>

              <button
                type="submit"
                className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 text-lg"
              >
                Tasdiqlash
              </button>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 text-lg"
              >
                Bekor qilish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
