import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Footer = (isDarkMode) => {
  return (
    <div  className='mt-20'>
        <div className='text-center' >

        <Image src={ isDarkMode? assets.logo_dark1:assets.logo1} alt='footer-bg' className='w-36 mx-auto mb-2'/>
        </div>

        <div className='w-full px-[12%] py-10 bg-[url("/footer-bg-color.png")]  bg-no-repeat bg-center bg-[length:90%_auto] text-center flex flex-col items-center gap-4 dark:bg-transparent dark:bg-[url("/footer-bg-color-dark.png")] dark:bg-no-repeat dark:bg-center dark:bg-[length:90%_auto]'>
            <p>
                @2025 Manoj Kumar. All rights reserved. <br />
                Built with <span className='text-red-500'>❤</span> using Next.js and Tailwind CSS.
            </p>
            <ul className='flex items-center justify-center gap-6 text-gray-700 font-Ovo sm:mt-0 mt-4  dark:text-white'>
                <li>
                    <a target='_blank' href="https://github.com/Manoj-Suddala">GitHub</a>
                </li>
                <li>
                    <a target='_blank' href="https://github.com/Manoj-Suddala">LinkedIn</a>
                </li>
                <li>
                    <a target='_blank' href="https://github.com/Manoj-Suddala">Twitter</a>
                </li>
            </ul>
        </div>
    </div>
    
  )
}

export default Footer