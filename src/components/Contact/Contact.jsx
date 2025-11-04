function Contact(){
    return(
        <>
        <section className="bg-[#F3F3F3] py-[60px] lg:py-[150px]">
            <div className="container px-4 xl:px-0">
                <div className="md:flex md:gap-[30px] lg:gap-20 xl:gap-[146px] items-center">
                    <div className="w-full lg:w-[526px] pb-7 lg:pb-0">
                        <h2 className="font-inter text-[#151515] text-[32px] lg:text-[44px] xl:text-[45px] font-bold pb-5 xl:pr-[45px]">We Do design, Code & Development</h2>
                        <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px] pb-[10px] pr-1">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                    <div className="w-full lg:w-[536px] bg-white py-[30px] lg:py-[61px] px-[30px] lg:px-[43px] rounded-[20px]">
                        <h3 className="font-inter text-[26px] lg:text-[30px] text-[#151515] font-bold text-center pb-[30px]">Get a free quote now</h3>
                        <form action="">
                            <div className="mb-5">
                                <label className="font-inter text-[16px] text-[#151515] font-medium leading-[26px] block pb-2.5">Name</label>
                                <input className="w-full border-[#E8E8E8] border px-[23px] py-[19px] rounded-[10px] outline-0 font-inter text-[16px] text-[#D0D0D0] font-medium leading-[26px]" type="text" placeholder="Enter your name" />
                            </div>
                            <div className="mb-5">
                                <label className="font-inter text-[16px] text-[#151515] font-medium leading-[26px] block pb-2.5">Email</label>
                                <input className="w-full border-[#E8E8E8] border px-[23px] py-[19px] rounded-[10px] outline-0 font-inter text-[16px] text-[#D0D0D0] font-medium leading-[26px]" type="text" placeholder="Enter your email" />
                            </div>
                            <div className="mb-5">
                                <label className="font-inter text-[16px] text-[#151515] font-medium leading-[26px] block pb-2.5">Phone</label>
                                <input className="w-full border-[#E8E8E8] border px-[23px] py-[19px] rounded-[10px] outline-0 font-inter text-[16px] text-[#D0D0D0] font-medium leading-[26px]" type="text" placeholder="Enter your phone number" />
                            </div>
                            <div className="mt-2.5">
                                <button className="bg-[#6A4DF4] w-full  py-[19px] rounded-[10px] font-inter font-semibold text-[20px] text-white leading-[26px]">Get Pricing Now</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}

export default Contact