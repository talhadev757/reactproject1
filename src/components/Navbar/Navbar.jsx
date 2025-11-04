import { useEffect, useState } from 'react';
import logo from '../../assets/logo.png'
import { FaBars } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
function Navbar(){
    const [menuShow, setMenuShow] = useState(false)
    const [isSticky, setIsSticky] = useState(false)
    
    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    })

    return(
        <>
        <nav className={`pt-5 fixed top-0 left-0 w-full z-30 px-4 xl:px-0 duration-500 transition-all
                ${isSticky ? 'bg-red-300 py-5 shadow-md' : 'bg-transparent py-5 lg:pt-[57px]'}
            `}>
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="logo">
                        <a href="">
                            <img src={logo} alt="" />
                        </a>
                    </div>
                    <div className='lg:hidden block'>
                        <FaBars onClick={()=> setMenuShow(!menuShow)} className='text-white text-[30px] cursor-pointer' />
                    </div>
                    <div className="menu hidden lg:block">
                        <ul  className='flex md:gap-[30px] gap-[68px]'>
                            <li><a href="">Home</a></li>
                            <li><a href="">About</a></li>
                            <li><a href="">Service</a></li>
                            <li><a href="">Careers</a></li>
                            <li><a href="">Contact</a></li>
                        </ul>
                    </div>
                    <div className="btn hidden lg:block">
                        <a href="" className='py-[15px] px-[42px] bg-[#6A4DF4] rounded-[10px] font-inter font-semibold text-white leading-[26px] text-[20px]'>Contact</a>
                    </div>
                </div>
            </div>
            <div className={`mobile-menu w-0 bg-red-400 z-99999 fixed top-0 right-0 flex flex-col justify-center items-center gap-5 duration-500 transition-all ease-in-out h-full
        
                 ${menuShow ? 'w-full opacity-100':'w-0 opacity-0 invisible'}
                
                `}>
                <button onClick={()=> setMenuShow(false)} className='absolute top-5 right-5 text-[40px] text-white font-semibold cursor-pointer'>
                     <IoMdClose  />
                </button>
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Service</a>
                <a href="">Careers</a>
                <a href="">Contact</a>
                
            </div>

        </nav>
        </>
    )
}

export default Navbar