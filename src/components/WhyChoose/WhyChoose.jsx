import whychoose from '../../assets/whychoose.jpg'
import why1 from '../../assets/why1.png'
function WhyChoose(){
    return(
        <>
        <section className="pt-[70px] lg:pt-[150px]">
            <div className="container px-4 xl:px-0">
                <div className="max-w-[802px] mx-auto text-center pb-[50px] lg:pb-[130px]">
                    <h2 className="font-inter text-[#151515] text-[36px] lg:text-[45px] font-bold pb-5 lg:px-[135px]">Why You Should Choose Agenc    </h2>
                    <p className="font-inter text-[14px] lg:text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                </div>
                <div className="md:flex md:gap-6 lg:gap-[105px] justify-between md:items-center">
                    <div className="sm:w-full max-w-[791px] grid grid-cols-2 gap-x-6 sm:gap-10 lg:gap-x-[103px] gap-y-[65px]">
                        <div>
                            <img src={why1} alt="" />
                            <h3 className='pt-5 font-inter text-[22px] lg:text-[25px] font-bold text-[#151515]'>Innovative Ideas</h3>
                            <p className='pt-2.5 font-inter text-[14px] lg:text-[16px] text-[#737373] font-normal leading-[26px]'>Because each project is different, we adapt to your business model.</p>
                        </div>
                        <div>
                            <img src={why1} alt="" />
                            <h3 className='pt-5 font-inter text-[22px] lg:text-[25px] font-bold text-[#151515]'>Innovative Ideas</h3>
                            <p className='pt-2.5 font-inter text-[14px] lg:text-[16px] text-[#737373] font-normal leading-[26px]'>Because each project is different, we adapt to your business model.</p>
                        </div>
                        <div>
                            <img src={why1} alt="" />
                            <h3 className='pt-5 font-inter text-[22px] lg:text-[25px] font-bold text-[#151515]'>Innovative Ideas</h3>
                            <p className='pt-2.5 font-inter text-[14px] lg:text-[16px] text-[#737373] font-normal leading-[26px]'>Because each project is different, we adapt to your business model.</p>
                        </div>
                        <div>
                            <img src={why1} alt="" />
                            <h3 className='pt-5 font-inter text-[22px] lg:text-[25px] font-bold text-[#151515]'>Innovative Ideas</h3>
                            <p className='pt-2.5 font-inter text-[14px] lg:text-[16px] text-[#737373] font-normal leading-[26px]'>Because each project is different, we adapt to your business model.</p>
                        </div>
                        
                    </div>
                    <div className="max-w-[428px] sm:mx-auto pt-7 lg:pt-0">
                        <img src={whychoose} alt="" />
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}
export default WhyChoose