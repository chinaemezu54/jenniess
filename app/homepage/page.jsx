import { BiCart, BiHeart, BiSearch } from "react-icons/bi";

export default function Homepage() {
    return (
        <div>
            {/* NAVBAR */}
            <nav className="px-10 bg-white">
                <div className="flex justify-between items-center py-2 gap-10">
                    <h1 className="text-[2rem]">Jennies</h1>
                    <div className=" px-5 py-1 flex gap-5 items-center bg-gray-100 rounded-md w-full max-w-[40rem]">
                        <input 
                            type="text" 
                            className="py-1 w-full rounded-md focus:outline-none text-sm"
                            placeholder="Search for Product"
                        />
                        <BiSearch />
                    </div>
                    <div className="flex items-center gap-5">
                        <BiHeart className="text-[1.5rem]"/>
                        <BiCart className="text-[1.5rem]"/>
                        <button>Login</button>
                    </div>
                </div>

                <div className="flex gap-5 text-sm pb-2 text-gray-600">
                    <div className="flex gap-5">
                        <p>Men</p>
                        <p>Women</p>
                        <p>Children</p>
                    </div>
                    |
                    <div className="flex gap-5">
                        <p>Shirts</p>
                        <p>Shorts</p>
                        <p>Trousers</p>
                        <p>Shoes</p>
                    </div>
                    |
                    <div className="flex gap-5">
                        <p>Shirts</p>
                        <p>Shorts</p>
                        <p>Trousers</p>
                        <p>Shoes</p>
                    </div>
                </div>
            </nav>

            {/* HERO */}
            <div className="h-[40rem] overflow-hidden w-full pb-10">
                <div className="w-full h-full absolute flex flex-col gap-20 justify-center items-center">
                    <div className="text-white flex flex-col justify-center items-center">
                        <h2 className="text-[3rem] font-bold">Explore Our Wonderful Catalogue</h2>
                        <p>Dive into the world of shopping to explore our wonderful catalogue. Get the best clothes today at great discount!</p>
                    </div>
                    <button className="px-6 py-1.5 rounded-md bg-[#ffffff] text-sm">Shop Now</button>
                </div>
                <img src="/images/img-2.jpg" alt="image" className="w-full object-contain"/>
            </div>

            {/* TRENDING */}
            <div className="py-10 pl-[3rem]">
                <h2 className="text-[2rem] ">Trending today</h2>
                <div className="flex gap-5 py-2">
                    <div className="relative w-[15rem] min-h-[20rem] overflow-hidden">
                        <BiHeart className="absolute right-5 top-5 text-white text-xl"/>
                        <img src="/images/img-7.jpg" alt="img" className="rounded-md h-full object-cover"/>
                    </div>
                    
                    <div className="relative w-[15rem] h-[20rem] overflow-hidden">
                        <BiHeart className="absolute right-5 top-5 text-white text-xl"/>
                        <img src="/images/img-8.jpg" alt="img" className="rounded-md h-full  object-cover"/>
                    </div>

                    <div className="relative w-[15rem] h-[20rem] overflow-hidden">
                        <BiHeart className="absolute right-5 top-5 text-white text-xl"/>
                        <img src="/images/img-5.jpg" alt="img" className="rounded-md h-full  object-cover"/>
                    </div>

                    <div className="relative w-[15rem] h-[20rem] overflow-hidden">
                        <BiHeart className="absolute right-5 top-5 text-white text-xl"/>
                        <img src="/images/img-9.jpg" alt="img" className="rounded-md h-full  object-cover"/>
                    </div>

                    <div className="relative w-[15rem] h-[20rem] overflow-hidden">
                        <BiHeart className="absolute right-5 top-5 text-white text-xl"/>
                        <img src="/images/img-2.jpg" alt="img" className="rounded-md h-full  object-cover"/>
                    </div>
                </div>
            </div>

            {/* SHOE */}
            <div className="px-10 flex h-[20rem] gap-5 mb-[5rem]">
                <div className="flex-1 w-full rounded-md overflow-hidden relative">
                    <div className="absolute top-5">
                        <h2>Get Your Groove On.</h2>
                        <button>Shop Now</button>
                    </div>
                    <img src="/images/img-1.jpg" alt="" className="object-cover h-full w-full"/>
                </div>

                <div className="w-[25rem] rounded-md overflow-hidden h">
                    <img src="/images/img-2.jpg" alt="" className="object-cover h-full w-full"/>
                </div>
            </div>

            {/* fOOTER */}
            <div className="bg-gray-800 text-white flex gap-64 pl-32 py-20 text-sm">
                <div>
                    <p className="text-xl">Jennies</p>
                </div>
                <div>
                    <p>Store</p>
                    <p>Shoes</p>
                    <p>Shorts</p>
                    <p>Hoodies</p>
                    <p>Caps</p>
                    <p>Sports</p>
                    <p>Underwear</p>
                    <p>Glasses</p>
                    <p>Jeans</p>
                    <p>Skirt</p>
                </div>
                <div>
                    <p>Men</p>
                    <p>Women</p>
                    <p>Children</p>
                    <p>Shoes</p>
                    <p>Store</p>
                    <p>Shoes</p>
                    <p>Store</p>
                    <p>Shoes</p>
                    <p>Store</p>
                    <p>Shoes</p>
                </div>
            </div>
        </div>
    )
}