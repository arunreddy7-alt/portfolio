import { FC } from 'react'
import { motion } from 'framer-motion'

import { styles } from '../styles'
import { fadeIn, textVariant } from '../utils/motion'
import SectionWrapper from './utils/SectionWrapper'

type FeedbackCardProps = {
    index: number
    testimonial: string
    name: string
    designation: string
    company: string
    image: string
}

const FeedbackCard: FC<FeedbackCardProps> = ({
    index,
    
    name,
    designation,
    company,
    image,
}) => (
    <motion.div
        variants={fadeIn('left', 'spring', index * 0.5, 0.75)}
        className="bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full"
    >
        <p className="text-white font-black text-[48px]">"</p>

        <div className="mt-1">
            

            

                <img
                    src={image}
                    alt={`feedback_by-${name}`}
                    className="w-10 h-10 rounded-full object-cover"
                />
            </div>
        
    </motion.div>
)

const Feedbacks = () => (
    <SectionWrapper idName="feedbacks">
       
              
                
            
        
    </SectionWrapper>
)

export default Feedbacks
