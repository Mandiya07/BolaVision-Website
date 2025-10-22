import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { inputClasses } from '../components/ui/formStyles';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { LockClosedIcon } from '../components/icons/LockClosedIcon';
import { CheckIcon } from '../components/icons/CheckIcon';
import { CLUBS } from '../constants';


const CheckoutPage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, updateSubscription } = useAuth();
    const plan = location.state?.plan; // 'fan', 'pro', or 'pro-club'
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const planDetails = {
        fan: { name: 'Fan Pass', price: '$4.99/month' },
        pro: { name: 'Pro Pass', price: '$14.99/month' },
        'pro-club': { name: 'Pro Club Pass', price: '$49.99/month'},
    };

    if (!plan || !planDetails[plan as keyof typeof planDetails]) {
        return (
            <div className="container mx-auto p-12 text-center">
                <h1 className="text-2xl text-red-500">No subscription plan selected.</h1>
            </div>
        );
    }

    const { name, price } = planDetails[plan as keyof typeof planDetails];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate API call to payment gateway
        setTimeout(() => {
            if (plan === 'fan' || plan === 'pro') {
                updateSubscription(plan);
            } else if (plan === 'pro-club' && user?.role === 'club_admin' && user.clubId) {
                const clubIndex = CLUBS.findIndex(c => c.id === user.clubId);
                if (clubIndex !== -1) {
                    CLUBS[clubIndex].subscriptionTier = 'pro';
                }
            }
            setIsProcessing(false);
            setIsSuccess(true);
             setTimeout(() => {
                navigate('/dashboard', { replace: true });
            }, 2000);
        }, 1500);
    };
    
    if (isSuccess) {
        return (
             <div className="container mx-auto flex items-center justify-center min-h-[60vh]">
                <div className="max-w-md w-full bg-bolavision-grey p-10 rounded-xl shadow-lg text-center">
                    <div className="w-20 h-20 bg-bolavision-green rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckIcon className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-2">Success!</h2>
                    <p className="text-gray-300">Your {name} subscription is now active. You will be redirected shortly.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight text-center mb-8">Complete Your Purchase</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="bg-bolavision-grey p-6 rounded-lg order-2 md:order-1">
                        <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">Order Summary</h2>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-400">{name}</span>
                            <span className="font-semibold">{price}</span>
                        </div>
                         <div className="flex justify-between items-center text-lg font-bold border-t border-gray-700 pt-2 mt-4">
                            <span>Total</span>
                            <span>{price}</span>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="bg-bolavision-grey p-6 rounded-lg order-1 md:order-2">
                         <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <CreditCardIcon className="w-6 h-6" />
                            Payment Details
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                             <div>
                                <label htmlFor="card-number" className="block text-sm font-medium text-gray-300 mb-1">Card Number</label>
                                <input type="text" id="card-number" className={inputClasses} placeholder="**** **** **** 1234" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="expiry" className="block text-sm font-medium text-gray-300 mb-1">Expiry</label>
                                    <input type="text" id="expiry" className={inputClasses} placeholder="MM / YY" required />
                                </div>
                                <div>
                                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-300 mb-1">CVC</label>
                                    <input type="text" id="cvc" className={inputClasses} placeholder="123" required />
                                </div>
                            </div>
                             <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name on Card</label>
                                <input type="text" id="name" className={inputClasses} placeholder="John Doe" required />
                            </div>
                            <button type="submit" disabled={isProcessing} className="w-full mt-4 bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                <LockClosedIcon className="w-5 h-5"/>
                                {isProcessing ? 'Processing...' : `Pay ${price.split('/')[0]}`}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;