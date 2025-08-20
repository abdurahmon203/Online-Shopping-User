import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetByIdQuery } from "../services/Category";
import { FaStar } from "react-icons/fa";
import { Heart } from "lucide-react";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReplayIcon from "@mui/icons-material/Replay";

const Rating = () => {
  const getStars = () => 5;
  const stars = getStars();

  return (
    <div className="flex items-center gap-1 mt-2">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={i < stars ? "text-yellow-400" : "text-gray-300"}
          size={16}
        />
      ))}
      <span className="text-gray-500 text-sm ml-1">
        (150 Reviews) |{" "}
        <span className="text-[#12CA5B] font-semibold ">In Stock</span>
      </span>
    </div>
  );
};

const ProductById = () => {
  const { id } = useParams();
  const { data: response, isLoading, error } = useGetByIdQuery(id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const sizes = ["XS", "S", "M", "L", "XL"];

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading product.</p>;

  const product = response?.data;
  const images = product?.images || [];
  const mainImageUrl = images[selectedImageIndex]
    ? `http://37.27.29.18:8002/images/${images[selectedImageIndex].images}`
    : "";

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="flex flex-col justify-center items-start md:flex-row gap-[100px]">
        <div className="flex gap-[50px] items-center ">
          <div className="flex flex-row md:flex-col gap-4">
            {images.map((img, index) => (
              <img
                key={index}
                src={`http://37.27.29.18:8002/images/${img.images}`}
                alt={`${product?.brand} ${index + 1}`}
                className={`bg-white rounded-lg w-[80px] h-[80px] object-cover shadow-sm cursor-pointer transition-transform duration-200 ${
                  selectedImageIndex === index ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => setSelectedImageIndex(index)}
              />
            ))}
          </div>

          <div className="flex items-center justify-center bg-white rounded-lg shadow-md w-[400px] h-[500px] overflow-hidden">
            <img
              src={mainImageUrl}
              alt={product?.brand}
              className="w-full h-full object-contain transition-transform duration-300"
            />
          </div>
        </div>
        <div className="font-bold">
          <div className="flex flex-col gap-[12px] ">
            <h1 className="text-3xl font-semibold dark:text-white mb-2 truncate">
              {product?.productName}
            </h1>

            <Rating />

            <div className="flex font-bold items-start gap-2">
              {product?.hasDiscount ? (
                <>
                  <span className="text-3xl font-bold">
                    ${product?.price - product?.discountPrice}
                  </span>
                  <span className="text-gray-500 line-through text-sm">
                    ${product?.price}
                  </span>
                </>
              ) : (
                <span className="text-black dark:text-white font-bold">
                  ${product?.price}
                </span>
              )}
            </div>
            <p className="text-[17px] border-b pb-[20px] w-full  text-[#00000099] dark:text-[white] ">
              {product?.description}
            </p>
          </div>
          <div>
            <div className="flex gap-[20px] mt-[20px] ">
              <h3 className="text-[20px] font-semibold mb-3">Colours:</h3>
              <div className="flex gap-2">
                <div
                  style={{ backgroundColor: product?.color }}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
                />
              </div>
            </div>
            <div className="flex gap-[20px] mt-[20px] ">
              <h3 className="text-[20px] font-semibold mb-3">Size:</h3>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <div
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex justify-center items-center w-8 h-8 rounded-sm border-[1.5px] border-[gray] cursor-pointer ${
                      selectedSize === size
                        ? "bg-red-500 text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    {size}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex border rounded overflow-hidden">
                <button onClick={decrement} className="px-3 py-1 text-white">
                  -
                </button>
                <span className="px-5 py-1 border-x">{quantity}</span>
                <button
                  onClick={increment}
                  className="px-3 py-1 bg-red-500 text-white hover:bg-red-600"
                >
                  +
                </button>
              </div>
              <button className="bg-red-500 text-white px-6 py-[4.5px] rounded hover:bg-red-600">
                Buy Now
              </button>
              <button className="border p-2 rounded">
                <Heart />
              </button>
            </div>

            <div className="border rounded divide-y">
              <div className="flex items-center gap-3 p-3">
                <span className="text-2xl">
                  <LocalShippingIcon sx={{ fontSize: "40px" }} />
                </span>
                <div>
                  <p className="font-semibold">Free Delivery</p>
                  <p className="text-sm text-gray-600 underline cursor-pointer">
                    Enter your postal code for Delivery Availability
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3">
                <span className="text-2xl">
                  <ReplayIcon sx={{fontSize: "40px"}} />
                </span>
                <div>
                  <p className="font-semibold">Return Delivery</p>
                  <p className="text-sm text-gray-600">
                    Free 30 Days Delivery Returns.{" "}
                    <span className="underline cursor-pointer">Details</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductById;
