/* eslint-disable no-unused-vars */
// @ts-nocheck
import React, { use, useEffect, useState } from 'react'
// import Jobs from '../jobs.json'
import JobListing from './JobListing'
import { Loader2 } from 'lucide-react'
import { ClipLoader } from 'react-spinners';


const JobListings = ({ isHome = false }) => {
    // console.log(Jobs)
    // const jobListings = isHome ? Jobs.slice(0, 3) : Jobs;
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchJobs = async () => {
            const apiUrl = isHome ? '/api/jobs?_limit=3' : '/api/jobs'
            try {
                const res = await fetch(apiUrl)
                const data = await res.json();
                setJobs(data)

            } catch (error) {
                console.error("Error fetchind data,", error);

            } finally {
                setLoading(false)
            }
        }
        fetchJobs();
    }, [])
    return (
        <section className="bg-blue-50 px-4 py-10">
            <div className="container-xl lg:container m-auto">
                <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
                    {isHome ? 'Latest Jobs' : 'All Jobs'}
                </h2>
                {loading ? (

                    <div className="animate-spin rounded-full h-24 w-24 border-b-4 m-auto border-gray-900 "></div>

                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {jobs.map((job) => (

                            <JobListing key={job.id} job={job} />
                        ))}
                    </div>
                )}
                {/* <Loader2 size={100} className='animate-spin ' /> */}
                {/* <ClipLoader color="#36d7b7" size={50} /> */}
            </div>
        </section>)
}

export default JobListings