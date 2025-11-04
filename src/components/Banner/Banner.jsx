import banner from '../../assets/banner.jpg'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
function Banner(){

    var settings = {
        dots: true,
        infinite: true,
        speed: 1500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows:false,
        autoplay:true,
        autoplaySpeed: 3000,
    };

    return(
        <>
        <section className='relative'>
            <img src={banner} className='w-full h-screen' alt="" />
            <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.6)]">
                <div className="w-full lg:max-w-[950px] absolute top-[50%] left-[50%] -translate-x-2/4 -translate-y-2/4">
                    <Slider {...settings}>
                        <div className="slider-item text-center mb-4">
                            <h2 className='font-inter text-[35px] sm:text-[30px] md:text-[75px] font-bold text-white leading-[120%] sm:pb-[10px] md:pb-[51px] pb-[51px] sm:pt-[30px] pt-0'>We Help brands with high quality services</h2>
                            <p className='font-inter text-[16px] text-white font-normal leading-[26px] max-w-[621px] mx-auto sm:pb-[30px] md:pb-[55px] pb-[55px] px-4 lg:px-0'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                            <a href="" className='py-[15px] px-[42px] bg-[#6A4DF4] rounded-[10px] font-inter font-semibold text-white leading-[26px] text-[20px]'>Get Started</a>
                        </div>
                        
                    </Slider>
                </div>
            </div>
        </section>
        </>
    )
}

export default Banner