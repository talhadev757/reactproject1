import quote from '../../assets/quote.png'
import review from '../../assets/review.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function PrevArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-1/2 left-0 -translate-y-1/2 z-10 cursor-pointer"
    >
      <i className="fa-solid fa-circle-chevron-left text-[40px] text-[#4756DF]"></i>
    </button>
  );
}

function NextArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-1/2 right-0 -translate-y-1/2 z-10 cursor-pointer"
    >
      <i className="fa-solid fa-circle-chevron-right text-[40px] text-[#4756DF] "></i>
    </button>
  );
}


function Review(){
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay:true,
        autoplaySpeed: 2000,
        centerMode: true,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                },
            },
        ]
    };
    return(
        <>
        <section className="pb-[60px] lg:pb-[227px] pt-[60px] lg:pt-[106px]">
            <div className="container px-4 lg:px-0">
                <div className="max-w-[620px] mx-auto text-center pb-[60px] lg:pb-[130px]">
                    <h2 className="font-inter text-[#151515] text-[32px] lg:text-[45px] font-bold pb-5">Some Client Reviews</h2>
                    <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                </div>
                <div className='slider-main relative'>
                    <Slider {...settings}>
                    <div className="item duration-500 rounded-[30px] px-[58px] lg:px-[50px] xl:px-[58px] py-[54px]">
                        <img src={quote} alt="" />
                        <p className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] py-5'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <div className='flex gap-[5px]'>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                        </div>
                        <div className='flex pt-8 gap-5 items-center'>
                            <div>
                                <img src={review} alt="" />
                            </div>
                            <div>
                                <h3 className='font-inter font-semibold text-[#232323] text-[20px] leading-[120%]'>Eric Drake</h3>
                                <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                            </div>
                        </div>
                    </div>
                    <div className="item duration-500 rounded-[30px] px-[58px] lg:px-[50px] xl:px-[58px] py-[54px]">
                        <img src={quote} alt="" />
                        <p className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] py-5'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <div className='flex gap-[5px]'>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                        </div>
                        <div className='flex pt-8 gap-5 items-center'>
                            <div>
                                <img src={review} alt="" />
                            </div>
                            <div>
                                <h3 className='font-inter font-semibold text-[#232323] text-[20px] leading-[120%]'>Eric Drake</h3>
                                <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                            </div>
                        </div>
                    </div>
                    <div className="item duration-500 rounded-[30px] px-[58px] lg:px-[50px] xl:px-[58px] py-[54px]">
                        <img src={quote} alt="" />
                        <p className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] py-5'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <div className='flex gap-[5px]'>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                        </div>
                        <div className='flex pt-8 gap-5 items-center'>
                            <div>
                                <img src={review} alt="" />
                            </div>
                            <div>
                                <h3 className='font-inter font-semibold text-[#232323] text-[20px] leading-[120%]'>Eric Drake</h3>
                                <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                            </div>
                        </div>
                    </div>
                    <div className="item duration-500 rounded-[30px] px-[58px] lg:px-[50px] xl:px-[58px] py-[54px]">
                        <img src={quote} alt="" />
                        <p className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] py-5'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <div className='flex gap-[5px]'>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                            <i class="fa-solid fa-star text-[20px] text-[#F9BD2C]"></i>
                        </div>
                        <div className='flex pt-8 gap-5 items-center'>
                            <div>
                                <img src={review} alt="" />
                            </div>
                            <div>
                                <h3 className='font-inter font-semibold text-[#232323] text-[20px] leading-[120%]'>Eric Drake</h3>
                                <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>Digital Marketor</p>
                            </div>
                        </div>
                    </div>
                    </Slider>
                </div>
            </div>
        </section>
        </>
    )
}

export default Review