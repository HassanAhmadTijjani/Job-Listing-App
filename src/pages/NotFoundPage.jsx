import { Link2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'

import React from 'react'

const NotFoundPage = () => {
    return (
        <>
            <section className="text-center flex flex-col justify-center items-center h-96">
                <TriangleAlert size={80} className='text-red-500  mb-4' />
                <h1 className="text-5xl font-bold mx-4 mb-4">404 Not Found</h1>
                <p className="text-xl mb-5">This page does not exist</p>
                <Link
                    to="/index"
                    className="text-white bg-indigo-700 hover:bg-indigo-900 rounded-md px-3 py-2 mt-4"
                >Go Back</Link
                >
            </section>
        </>
    )
}

export default NotFoundPage