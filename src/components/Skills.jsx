import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/assets'

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='skills'
      className='py-20 bg-dark-100'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>My <span className='text-blue-500'>Skills</span></h2>
        <p className='text-gray-400 text-center mx-auto mb-16'>
          Here are some of the technologies and tools I work with
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          {skills.map((item, index) => (
            <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer'>
              <div className='flex items-center mb-4'>
                <item.icon className='w-12 h-12 text-purple mr-6' />
                <h3 className='text-xl font-semibold text-white'>{item.title}</h3>
              </div>
              <p className='text-gray-400 mb-4'>{item.description}</p>
              <div className='flex flex-wrap gap-2'>
                {item.tags.map((tag, i) => (
                  <span key={i} className='px-3 py-1 text-sm rounded-full bg-purple/20 text-purple'>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Skills