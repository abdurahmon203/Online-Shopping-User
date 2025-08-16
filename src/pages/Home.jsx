import Carousel2 from "./Carousel";

const Home = () => {
  return (
    <div>
      <div className="md:flex block justify-between items-center ">
        <div className="flex flex-col gap-[20px] py-[30px] border-r-0 md:border-r-[1.5px] pr-[30px] ">
            <p className="text-[#000000] text-[16px] ">Woman’s Fashion</p>
            <p className="text-[#000000] text-[16px] ">Men’s Fashion</p>
            <p className="text-[#000000] text-[16px] ">Electronics</p>
            <p className="text-[#000000] text-[16px] ">Home & Lifestyle</p>
            <p className="text-[#000000] text-[16px] ">Medicine</p>
            <p className="text-[#000000] text-[16px] ">Sports & Outdoor</p>
            <p className="text-[#000000] text-[16px] ">Baby’s & Toys</p>
            <p className="text-[#000000] text-[16px] ">Groceries & Pets</p>
            <p className="text-[#000000] text-[16px] ">Health & Beauty</p>
        </div>
        <Carousel2 />
      </div>
    </div>
  );
};

export default Home;
