import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';



const Slider = () => {
    return (
        <Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={30}
  slidesPerView={1}
  navigation
  pagination={{ clickable: true }}
  autoplay={{ delay: 3000, disableOnInteraction: false }}
  loop={true}
>
  <SwiperSlide>
    <img src="https://i.ibb.co.com/VYvw02Ly/bunny.jpg" className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-lg" />
  </SwiperSlide>
  <SwiperSlide>
    <img src="https://i.ibb.co.com/mV9RsZ8z/child-toys-still-life.jpg" alt="Toy Slide 2" className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-lg" />
  </SwiperSlide>
  <SwiperSlide>
    <img src="https://i.ibb.co.com/mFNkd6HK/panda.jpg" alt="Toy Slide 3" className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-lg" />
  </SwiperSlide>
</Swiper>





    );
};

export default Slider;