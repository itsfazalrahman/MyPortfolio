import React from 'react'
import { motion } from 'framer-motion'

const Projects = () => {
  return (
    <motion.dev
    initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: true }}
      id='projects'
      className='py-20 bg-dark-200'
      >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                My
                <span className='text-purple'>Projects</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-10'>
            </p>

        </div>

        





    </motion.dev>
  )
}

export default Projects
