import logo from '../../assets/logo.png'
function Footer(){
    return(
        <>
        <section className='pt-[60px] lg:pt-[150px]'>
            <div className="container pb-[40px] px-4 xl:px-0">
                <div className="lg:flex lg:gap-[50px] xl:gap-[131px]">
                    <div className="w-full md:w-[80%] lg:w-[356px] pb-6 lg:pb-0">
                        <img src={logo} alt="" />
                        <p className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pt-[30px]'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                    </div>
                    <div className='grid grid-cols-2 sm:grid-cols-4  lg:grid-cols-4 lg:gap-[30px] xl:gap-[131px] gap-y-6 lg:gap-y-0'>
                        <div className="w-[72px]">
                            <h3 className='font-inter font-semibold text-[20px] text-[#151515] pb-10'>About</h3>

                            <div className='flex flex-col'>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>About Us</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Features</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>News</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Careers</a>
                            </div>
                        </div>
                        <div className="w-[121px]">
                            <h3 className='font-inter font-semibold text-[20px] text-[#151515] pb-10'>Company</h3>
                            <div className='flex flex-col'>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Our Team</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Partner With Us</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>FAQ</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Blog</a>
                            </div>
                        </div>
                        <div className="w-[118px]">
                            <h3 className='font-inter font-semibold text-[20px] text-[#151515] pb-10'>Support</h3>

                            <div className='flex flex-col'>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>About</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Support Center</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Feedback</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Contact Us</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>Accesbility</a>
                            </div>
                        </div>
                        <div className="w-[122px]">
                            <h3 className='font-inter font-semibold text-[20px] text-[#151515] pb-10'>Get in touch</h3>

                            <div className='flex flex-col'>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>info@gmail.com</a>
                                <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-5'>+88 0121 0212</a>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container py-[33px] border-t border-[#E8E8E8] ">
                <p className='text-center font-inter text-[16px] text-[#D0D0D0] font-normal leading-[26px]'>All credit goes to @agence.com</p>
            </div>
        </section>
        </>
    )
}
export default Footer