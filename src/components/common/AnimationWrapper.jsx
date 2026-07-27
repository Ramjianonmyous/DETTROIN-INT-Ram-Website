import React from 'react'
import { motion } from 'framer-motion'

const AnimationWrapper = ({ 
  children, 
  animation = 'fadeInUp', // fadeInUp | fadeIn | slideInLeft | slideInRight | scaleIn
  delay = 0,
  threshold = 0.1,
  once = true,
  className = '',
  ...props 
}) => {
  const variants = {
    fadeInUp: {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 }
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    },
    slideInLeft: {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0 }
    },
    slideInRight: {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0 }
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.9 },
      visible: { opacity: 1, scale: 1 }
    }
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, threshold }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      variants={variants[animation]}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default AnimationWrapper