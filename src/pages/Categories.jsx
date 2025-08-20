import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useGetCategoryQuery } from "../services/Category";

const NextArrow = ({ onClick }) => (
  <button
    className="absolute right-2 top-[-50px] -translate-y-1/2 z-10 text-white bg-[#DB4444] p-2 rounded-full shadow-lg hover:bg-[#a33535]"
    onClick={onClick}
  >
    &gt;
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    className="absolute right-15 top-[-50px] -translate-y-1/2 z-10 text-white bg-[#DB4444] p-2 rounded-full shadow-lg hover:bg-[#a33535]"
    onClick={onClick}
  >
    &lt;
  </button>
);

const Categories = () => {
  const { data, error, isLoading } = useGetCategoryQuery();

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 6,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500">Error loading categories!</p>
    );

  return (
    <div className="py-12">
      <div className="flex gap-[10px] items-center mb-6">
        <div className="border-[#DB4444] border-[1px] bg-[#DB4444] w-[20px] h-[40px] rounded-md shadow-md" />
        <h1 className="text-[#DB4444] text-[20px] font-semibold">Categories</h1>
      </div>

      <h1 className="w-[180px] md:w-auto text-[36px] font-bold dark:text-white mb-6">
        Browse By Category
      </h1>

      <div className="relative">
        <Slider autoplay autoplaySpeed={2000} {...settings}>
          {data?.data?.slice(0, 7).map((el, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div
                className="m-auto group cursor-pointer border rounded-xl 
                border-gray-300 dark:border-gray-600
                flex flex-col items-center justify-center gap-3 
                p-3 w-[150px] h-[160px] text-center
                shadow-md bg-white dark:bg-gray-800
                hover:bg-[#DB4444] hover:text-white 
                transition-all duration-300"
              >
                {idx != 6 && (
                  <div className="text-[#DB4444] group-hover:text-white">
                    <img
                      src={`http://37.27.29.18:8002/images/${el.categoryImage}`}
                      alt={el.categoryName}
                      className="dark:invert w-16 h-16 object-contain transition-all duration-300 group-hover:invert"
                    />
                  </div>
                )}
                <h1 className="text-[18px] font-semibold">{el.categoryName}</h1>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Categories;
