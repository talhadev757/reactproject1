import web from '../../assets/web.png'
function Service(){
    return (
        <>
        <section className="pb-[103px]">
            <div className="container px-4 xl:px-0">
                <div className="max-w-[610px] mx-auto text-center pb-[50px]">
                    <h2 className="font-inter text-[#151515] text-[32px] lg:text-[45px] font-bold pb-5">Our Provided Services</h2>
                    <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6">
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service-item hover:shadow-service rounded-[20px] text-center pt-20 pb-[47px] md:px-10 lg:px-5 xl:px-[49px] px-[49px]">
                        <img src={web} className='mx-auto' alt="" />
                        <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-10 pb-5'>Web Design</h3>
                        <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px] pr-2'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}

export default Service