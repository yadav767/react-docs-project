import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoMdClose } from "react-icons/io";
import { motion } from "motion/react"

const Card = ({ data, reference }) => {
    return (
        <motion.div
            drag
            dragConstraints={reference}
            whileDrag={{ scale: 1.1 }}
            dragTransition={{bounceStiffness:100, bounceDamping:10}} 
            className='relative w-60 h-72 bg-zinc-900 rounded-[35px] overflow-hidden text-white px-8 py-10'>
            <FaRegFileAlt />
            <p className='text-sm flex-shrink-0 mt-5 leading-tight font-semibolt'>{data.desc}</p>
            <div className="footer absolute bottom-0 left-0 w-full  " >
                <div className='flex justify-between items-center py-2 px-8 mb-2 '>
                    <h5>{data.fileSize}</h5>
                    <span className='w-7 h-7 bg-zinc-500 rounded-full flex items-center justify-center'>
                        {data.close ? <IoMdClose /> : <LuDownload size=".7em" color='#fff' />}
                    </span>
                </div>
                {data.tag.isOpen &&
                    <div className={`tag w-full py-4 ${data.tag.tagColor === "blue" ? "bg-blue-700" : "bg-green-600"} flex items-center justify-center`}>
                        <h3 className='text-sm'>{data.tag.tagTitle}</h3>
                    </div>
                }
            </div>
        </motion.div>
    )
}

export default Card