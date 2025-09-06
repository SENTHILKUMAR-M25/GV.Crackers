
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../Redux/Slice";

export default function ProductForm() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.products.categories);

  const [formData, setFormData] = useState({
    categoryId: "",
    img: "",
    Name: "",
    Mkt_price: "",
    our_price: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, img: imageUrl }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.categoryId) {
      alert("⚠️ Please select the type of crackers!");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      dispatch(
        addProduct({
          categoryId: Number(formData.categoryId),
          product: {
            img: formData.img,
            Name: formData.Name,
            // ensure numbers (not strings)
            Mkt_price: Number(formData.Mkt_price),
            our_price: Number(formData.our_price),
            // ❌ no Qty here; slice will force Qty: 0
          },
        })
      );

      setFormData({
        categoryId: "",
        img: "",
        Name: "",
        Mkt_price: "",
        our_price: "",
      });

      setLoading(false);
    }, 300);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-22 border rounded-2xl shadow-lg p-6 space-y-4 bg-white"
    >
      <h2 className="text-xl font-bold text-center">Add New Product</h2>

      <select
        name="categoryId"
        value={formData.categoryId}
        onChange={handleChange}
        className="w-full border p-2 rounded-lg text-gray-600"
      >
        <option value="" disabled>
          Select the type of crackers
        </option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.Name}
          </option>
        ))}
      </select>

      <input
        type="text"
        name="Name"
        placeholder="Product Name"
        value={formData.Name}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded-lg"
      />

      <input
        type="number"
        name="Mkt_price"
        placeholder="Market Price"
        value={formData.Mkt_price}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded-lg"
      />

      <input
        type="number"
        name="our_price"
        placeholder="Our Price"
        value={formData.our_price}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded-lg"
      />

      <input
        type="file"
        name="img"
        accept="image/*"
        onChange={handleFileChange}
        className="w-full border p-2 rounded-lg"
      />

      {formData.img && (
        <img
          src={formData.img}
          alt="Preview"
          className="h-16 w-16 object-cover rounded-lg border"
        />
      )}

      <button
        type="submit"
        disabled={loading}
        className={`w-full flex justify-center items-center bg-blue-600 text-white font-semibold py-2 rounded-lg transition ${
          loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
        }`}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              ></path>
            </svg>
            Adding...
          </span>
        ) : (
          "Add Product"
        )}
      </button>
    </form>
  );
}
