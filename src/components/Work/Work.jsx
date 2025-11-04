import work1 from '../../assets/work1.jpg'
function Work(){
    return(
        <>
        <section className="bg-[#F3F3F3] py-[60px] lg:py-[150px]">
            <div className="container px-4 xl:px-0">
                <div className="max-w-[610px] mx-auto text-center pb-[50px] lg:pb-[106px]">
                    <h2 className="font-inter text-[#151515] text-[32px] lg:text-[45px] font-bold pb-5">Our Recent Work</h2>
                    <p className="font-inter text-[16px] text-[#737373] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[20px]">
                        <img src={work1} className='w-full rounded-[20px]' alt="" />
                        <div className='py-[30px] px-[42px] text-center'>
                            <h3 className='font-inter sm:text-[18px] text-[20px] text-[#151515] font-bold pb-[10px]'>Task Management App</h3>
                            <p className='font-inter text-[16px] text-[#737373] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}

export default Work