import React, { useState, useEffect } from 'react'
import Loading from './Loading'
import { useAppContext } from '../context/AppContext'

const Credits = () => {
    const [plans, setPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [purchasing, setPurchasing] = useState(null)
    const { fetchPlans, purchaseCredits } = useAppContext()

    const loadPlans = async () => {
        const fetchedPlans = await fetchPlans()
        setPlans(fetchedPlans)
        setLoading(false)
    }

    const handlePurchase = async (planId) => {
        setPurchasing(planId)
        const result = await purchaseCredits(planId)
        if (result.success) {
            alert(result.message || `Successfully purchased! You now have ${result.credits} credits.`)
        } else {
            alert(result.error)
        }
        setPurchasing(null)
    }

    useEffect(() => {
        loadPlans()
    }, [])

    if (loading) return <Loading/>

    return (
        <div className='max-w-7xl h-screen overflow-y-scroll mx-auto px-4 sm:px-6 lg:px-8 py-12'>
            <h2 className='text-3xl font-semibold text-center mb-10 xl:mt-30 text-gray-800 dark:text-white'>Credits Plans</h2>
            <div className='flex flex-wrap justify-center gap-8'>
                {plans.map((plan) => (
                    <div key={plan.id} className={`border border-gray-200 dark:border-blue-900 rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-[300px] flex-col ${plan.id === "pro" ? "bg-blue-50 dark:bg-blue-900" : "bg-white dark:bg-transparent"}`}>
                        <div className='flex-1'>
                            <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>{plan.name}</h3>
                            <p className='text-2xl font-bold text-blue-800 dark:text-blue-300 mb-4'>
                                ${plan.price}
                                <span className='text-base font-normal text-gray-600 dark:text-blue-200'> / {plan.credits} credits</span>
                            </p>
                            <ul className='list-disc list-inside text-sm text-gray-700 dark:text-blue-200 space-y-1'>
                                {plan.features?.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                        <button 
                            onClick={() => handlePurchase(plan.id)}
                            disabled={purchasing === plan.id}
                            className='mt-6 bg-blue-800 hover:bg-blue-900 active:bg-blue-900 text-white font-medium py-2 rounded transition-colors cursor-pointer w-full text-center disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {purchasing === plan.id ? 'Processing...' : 'Buy Now'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Credits