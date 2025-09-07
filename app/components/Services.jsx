import React from 'react'
import { serviceData } from '@/assets/assets'
import Image from 'next/image'
import { motion } from 'motion/react'
import { assets } from '@/assets/assets'

const Services = (isDarkMode) => {
  return (
    <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 1 }}
    id='services' className='w-full px-[12%] py-10 scroll-mt-20' >
        <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='text-center mb-2 text-lg font-Ovo'>What I Offer</motion.h4>
        <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='text-center text-5xl font-Ovo'>My Services</motion.h2>
        <motion.p
        initial={{opacity: 0 }}
        whileInView={{opacity: 1}}
        transition={{ duration: 0.5, delay: 0.7 }}
        className=' text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
            I offer a range of frontend web development services to help you build your online presence. Whether you need a simple landing page or a complex web application, I can help you achieve your goals with high-quality code and a focus on user experience.
        </motion.p>
        <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6,delay: 0.9 }}
        className='grid gap-6 my-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4'>
          {serviceData.map((service, index) => (
            <motion.div 
            whileHover={{ scale: 1.05 }}
            key={index} className='border border-gray-400 rounded-lg p-6 cursor-pointer hover:bg-[#fcf4ff] hover:-translate-y-1 duration-500 hover:shadow-2xl shadow-black dark:border-white dark:shadow-white
                        dark:hover:bg-[#2a004a]/50 '>
              <Image src={service.icon} alt={service.title} className='w-8'/>
              <h3 className=' text-lg font-semibold text-gray-700 dark:text-white'>{service.title}</h3>
              <p className='text-gray-600 text-sm leading-5 dark:text-white/80'>{service.description}</p>
              <a href={service.link} className='flex items-center gap-2 text-sm mt-5'>Read more <Image src={isDarkMode? assets.right_arrow_bold_dark:assets.right_arrow} alt='.' className='w-4'/></a>
            </motion.div>
          )
        )}

        </motion.div>

    </motion.div>
  )
}

export default Services