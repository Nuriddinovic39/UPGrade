import React, { useState } from "react";
import { CiHeart, CiWallet } from "react-icons/ci";
import { FaCartShopping, FaTrash } from "react-icons/fa6";
import { LiaSmsSolid } from "react-icons/lia";
import { LuSunDim } from "react-icons/lu";
import { VscSettings } from "react-icons/vsc";
import { CartModal } from "../CartModal/CartModal";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export const UPG = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Mahsulotlar ro'yxati
  const [products, setProducts] = useState([
    { id: 11, title: "UPG Gaming Monitor M24F", price: 1800000, img: "https://files.ox-sys.com/cache/800x_/image/01/81/13/01811302291d62796af84d5d50a91966405a42a2959eb278625647548e0a1447.png" },
    { id: 12, title: "UPG Wireless Earbuds W5", price: 420000, img: "https://acefast.com/wp-content/uploads/2025/08/acefast-w5-hybrid-noise-reduction-tws-earbuds-headset.jpg" },
    { id: 1, title: "GravaStar Mercury M2 Wireless", price: 726000, img: "https://files.ox-sys.com/cache/800x_/image/5e/d5/b4/5ed5b47030c7673b5be5533e97a98c59992f9e6308917104d7a28a9f769bf736.png" },
    { id: 2, title: "GravaStar Mercury V75 Pro Cyberpunk", price: 2057000, img: "https://files.ox-sys.com/cache/800x_/image/fc/d5/52/fcd55288bc3e10f2f954a31263e2310d929b6f525eeb5ecf604615071173c428.webp" },
    { id: 3, title: "GravaStar Sirius Pro", price: 2200000, img: "https://files.ox-sys.com/cache/800x_/image/36/04/d3/3604d30f20b17b01e46277f5c3c74747305191418fe17c1b013150d32cbcd562.png" },
    { id: 4, title: "UPG Gaming Mouse X100", price: 450000, img: "https://files.ox-sys.com/cache/800x_/image/0c/98/c9/0c98c9b7fc2f9c9dad282cc7bd05752f4e18d627c7bb79854a1c909d1465c6a5.png" },
    { id: 5, title: "UPG Mechanical Keyboard K10", price: 780000, img: "https://files.ox-sys.com/cache/800x_/image/30/21/e8/3021e8d0ff3a79129d7c94b39b5b714a09ea2fe99d667a0390e253d2f42b27cd.webp" },
    { id: 6, title: "UPG RGB Mousepad L200", price: 120000, img: "https://files.ox-sys.com/cache/800x_/image/79/8d/57/798d57fdc201e51556e93bf472e6c13a7349bbe567991e26d5a636d36d522bca.png" },
    { id: 7, title: "UPG Headset H7", price: 600000, img: "https://files.ox-sys.com/cache/800x_/image/bd/21/e0/bd21e0835c47663d650af82b46307721705df5a59eaa298198276b05db5ce1b8.webp" },
    { id: 8, title: "UPG Portable Charger P5000", price: 350000, img: "https://files.ox-sys.com/cache/800x_/image/8c/e0/0e/8ce00e6ff73b5f0646cf41eaafb537bd6d1ad6e86dce244cbdb83790e3a8f41b.webp" },
    { id: 9, title: "UPG Gaming Chair GC-01", price: 1250000, img: "https://files.ox-sys.com/cache/800x_/image/d9/d5/92/d9d592c9ef203b882ec4839d4166ebd6d9268d24583859bd7a00fd6a445ed865.png" },
    { id: 10, title: "UPG Smartwatch S3", price: 980000, img: "https://files.ox-sys.com/cache/800x_/image/97/87/2e/97872e4b15679d6f771f65936628182b7459afb8e5615de6921b30ef2c68b81d.png" },
  ]);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) removeFromCart(id);
    else
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
  };

  // Admin functions
  const addProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
  };
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className={darkMode ? "w-full bg-gray-900 text-white" : "w-full bg-white text-black"}>
      
      {/* NAVBAR */}
      <header className={darkMode ? "w-full shadow-md bg-gray-800" : "w-full shadow-md bg-white"}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <img
            src="https://files.ox-sys.com/cache/original/image/d7/3d/17/d73d17452d7c7cd96e0f7e1e486fbb64538e33e4a91e9ef39b80a2603bcb2c31.png"
            alt="UPG Logo"
            className="w-32"
          />

          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={darkMode ? "w-80 border border-gray-600 rounded-lg px-4 py-2 bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500" : "w-80 border border-gray-300 rounded-lg px-4 py-2 bg-white text-black outline-none focus:ring-2 focus:ring-blue-500"}
          />

          <ul className="flex items-center gap-6 text-sm font-medium">
            <li className="flex items-center gap-1 cursor-pointer"><CiWallet size={20} /> UZS / USD</li>
            <li className="flex items-center gap-1 cursor-pointer"><VscSettings size={20} /> Сравнение</li>
            <li className="flex items-center gap-1 cursor-pointer"><CiHeart size={22} /> Избранное</li>

            <li className="flex items-center gap-1 cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <FaCartShopping size={20} /> Корзина ({cartItems.length})
            </li>

            <li className="flex items-center gap-1 cursor-pointer"><LiaSmsSolid size={20} /> Контакт</li>

            <li onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-1 cursor-pointer">
              <LuSunDim size={20} /> Тема
            </li>

            {/* Admin icon */}
            <li
              onClick={() => setIsAdminOpen(!isAdminOpen)}
              className="flex items-center gap-1 cursor-pointer text-red-500 font-bold"
              title="Admin Panel"
            >
              👤
            </li>
          </ul>
        </div>
      </header>

      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto mt-8 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className={darkMode ? "bg-gray-800 text-white shadow-lg rounded-lg overflow-hidden border border-gray-700" : "bg-white text-black shadow-lg rounded-lg overflow-hidden border"}>
            <img src={product.img} alt={product.title} className="w-full h-56 object-cover" />
            <div className="p-4">
              <p className="font-semibold">{product.title}</p>
              <p className={darkMode ? "text-gray-300 mt-1" : "text-gray-500 mt-1"}>{product.price.toLocaleString()} UZS</p>
              <button onClick={() => addToCart(product)} className="mt-3 flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 w-full justify-center transition">
                <FaCartShopping /> Savatga qo‘shish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CART MODAL */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        darkMode={darkMode}
      />

      {/* ADMIN PANEL */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex justify-center items-start pt-10 overflow-y-auto">
          <div className={darkMode ? "bg-gray-900 text-white w-3/4 p-6 rounded-xl" : "bg-white text-black w-3/4 p-6 rounded-xl"}>
            <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>

            <AddProductForm addProduct={addProduct} darkMode={darkMode} />

            <div className="mt-6 grid gap-4">
              {products.map((p) => (
                <div key={p.id} className="flex items-center justify-between border-b pb-3">
                  <p>{p.title} - {p.price.toLocaleString()} UZS</p>
                  <button onClick={() => deleteProduct(p.id)} className="flex items-center gap-2 text-red-500 font-bold">
                    <FaTrash /> O‘chirish
                  </button>
                </div>
              ))}
            </div>

            <button onClick={() => setIsAdminOpen(false)} className="mt-6 bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600">Yopish</button>
          </div>
        </div>
      )}
    </div>
  );
};

// AddProductForm component
const AddProductForm = ({ addProduct, darkMode }) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price) return;
    addProduct({ title, price: parseInt(price), img });
    setTitle(""); setPrice(""); setImg("");
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 mb-6">
      <input type="text" placeholder="Product Title" value={title} onChange={(e) => setTitle(e.target.value)} className={darkMode ? "p-2 rounded bg-gray-700 text-white" : "p-2 rounded bg-gray-100 text-black"} required />
      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className={darkMode ? "p-2 rounded bg-gray-700 text-white" : "p-2 rounded bg-gray-100 text-black"} required />
      <input type="text" placeholder="Image URL" value={img} onChange={(e) => setImg(e.target.value)} className={darkMode ? "p-2 rounded bg-gray-700 text-white" : "p-2 rounded bg-gray-100 text-black"} />
      <button type="submit" className="bg-green-600 text-white py-2 rounded hover:bg-green-700">Add Product</button>
    </form>
  );
};
