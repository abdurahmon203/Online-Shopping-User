import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { FaStar } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useGetProductsQuery } from "../services/Product";
import { Link } from "react-router-dom";
import ProductById from "./ProductById";

const NextArrow = ({ onClick }) => (
  <button
    className="absolute -right-3 md:right-2 top-[-45px] -translate-y-1/2 z-10 text-white bg-[#DB4444] p-2 rounded-full shadow-lg hover:bg-[#a33535] transition"
    onClick={onClick}
  >
    &gt;
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    className="absolute right-12 md:right-12 top-[-45px] -translate-y-1/2 z-10 text-white bg-[#DB4444] p-2 rounded-full shadow-lg hover:bg-[#a33535] transition"
    onClick={onClick}
  >
    &lt;
  </button>
);

const Rating = ({ quantity }) => {
  const getStars = () => {
    if (quantity >= 80) return 5;
    if (quantity >= 50) return 4;
    if (quantity >= 20) return 3;
    if (quantity >= 10) return 2;
    return 1;
  };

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
      <span className="text-gray-500 text-sm ml-1">({quantity})</span>
    </div>
  );
};

const Products = () => {
  const { data, error, isLoading } = useGetProductsQuery();
  let deadline = localStorage.getItem("countdownDeadline");
  deadline = Number(deadline);

  const now = Date.now();
  const distance = deadline - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center">Axios Error...</p>;

  return (
    <div className="py-12 relative">
      <div className="flex gap-[10px] items-center mb-6">
        <div className="border-[#DB4444] border-[1px] bg-[#DB4444] w-[20px] h-[40px] rounded-md shadow-md" />
        <h1 className="text-[#DB4444] text-[20px] font-semibold">Today’s</h1>
      </div>

      <div className="flex items-center gap-[80px] mb-6">
        <h1 className="text-[28px] md:text-[36px] font-bold dark:text-white">
          Flash Sales
        </h1>
        <div className="md:flex hidden gap-5">
          <div>
            <p className="text-[12px] font-bold">Days</p>
            <div className="flex items-center gap-4">
              <h1 className="font-bold text-3xl">
                {days < 10 ? `0${days}` : days}
              </h1>
              <p className="font-bold text-[#DB4444]">:</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-bold">Hours</p>
            <div className="flex items-center gap-4">
              <h1 className="font-bold text-3xl ">
                {hours < 10 ? `0${hours}` : hours}
              </h1>
              <p className="font-bold text-[#DB4444]">:</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-bold">Minutes</p>
            <div className="flex items-center gap-4">
              <h1 className="font-bold text-3xl ">
                {minutes < 10 ? `0${minutes}` : minutes}
              </h1>
              <p className="font-bold text-[#DB4444]">:</p>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-bold">Seconds</p>
            <div className="flex items-center gap-4">
              <h1 className="font-bold text-3xl ">
                {seconds < 10 ? `0${seconds}` : seconds}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <Slider {...settings}>
          {data?.data?.products?.map((el) => (
            <motion.div
              key={el.id}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-2"
            >
              <div
                className="group relative border rounded-xl 
                  border-gray-200 dark:border-gray-600
                  bg-white dark:bg-gray-800 
                  shadow-md overflow-hidden
                  transition-all duration-300"
              >
                <div className="absolute top-2 right-2 flex flex-col gap-2 z-10">
                  <button className="bg-white p-2 rounded-full border shadow-md">
                    <Heart size={18} className="text-gray-700" />
                  </button>
                  <Link to={`/product/${el.id}`}>
                    <button className="bg-white p-2 rounded-full border shadow-md">
                      <Eye size={18} className="text-gray-700" />
                    </button>
                  </Link>
                </div>

                {el.hasDiscount && (
                  <span className="absolute top-2 left-2 bg-[#DB4444] text-white text-sm font-bold px-2 py-1 rounded-md z-10">
                    {Math.round(
                      ((el.price - el.discountPrice) / el.price) * 100
                    ) - 100}
                    %
                  </span>
                )}

                <div className="flex items-center justify-center h-72 md:h-80 bg-gray-50 dark:bg-gray-200">
                  <img
                    src={`http://37.27.29.18:8002/images/${el.image}`}
                    alt={el.productName}
                    className="max-h-40 md:max-h-52 mix-blend-multiply object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-4">
                  <h1 className="font-semibold text-lg dark:text-white mb-2 truncate">
                    {el.productName}
                  </h1>

                  <div className="flex items-center gap-2">
                    {el.hasDiscount ? (
                      <>
                        <span className="text-[#DB4444] font-bold">
                          ${el.price - el.discountPrice}
                        </span>
                        <span className="text-gray-500 line-through text-sm">
                          ${el.price}
                        </span>
                      </>
                    ) : (
                      <span className="text-black dark:text-white font-bold">
                        ${el.price}
                      </span>
                    )}
                  </div>

                  <Rating quantity={el.quantity} />
                </div>

                <button
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full bg-[#DB4444] text-white py-2 font-medium shadow-md 
                    opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  Add To Cart
                </button>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Products;
