import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Shop = () => {
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('regular');

  const products = [
    {
      id: 1,
      name: 'REVN Premium Foam Kit',
      price: 49.99,
      size: 'Complete Kit',
      popular: true,
      description: 'Everything you need for professional shoe cleaning at home',
      features: [
        'Premium Cleaning Foam (250ml)',
        'Professional Soft-Bristle Brush',
        'Premium Microfiber Cloth',
        'Cleans 50+ pairs of shoes',
        'Safe for all materials'
      ],
    }
  ];

  const handleBuyNow = (product) => {
    navigate(`/shop/${product.id}`, { state: { product } });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
            Shop <span className="text-primary-600">REVN</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The complete professional shoe cleaning kit
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            {products.map((product) => (
              <div
                key={product.id}
                className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md w-full border-4 border-primary-600"
              >
                {product.popular && (
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-bold z-10">
                    Most Popular
                  </div>
                )}

                <div className="bg-gradient-to-br from-primary-100 to-blue-100 p-8 flex items-center justify-center overflow-hidden">
                  <img 
                    src="/src/assets/images/all_products.jpg" 
                    alt="REVN Premium Foam Kit - Complete Set"
                    className="w-full h-64 object-contain"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <div className="text-4xl font-black text-primary-600 mb-4">
                    ${product.price}
                  </div>
                  <p className="text-gray-600 mb-6">{product.description}</p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-gray-700">
                        <svg
                          className="w-5 h-5 text-primary-600 mr-2 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleBuyNow(product)}
                    className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-200 ${
                      product.popular
                        ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                        : 'bg-gray-100 text-primary-600 hover:bg-primary-50 border-2 border-primary-600'
                    }`}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Offer Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-blue-700 rounded-3xl p-12 text-white shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-block bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-4">
                  Limited Time Offer
                </div>
                <h2 className="text-4xl font-black mb-4">Multi-Pack & Save 25%</h2>
                <p className="text-xl opacity-90 mb-6">
                  Get 3 REVN Premium Foam Kits and save big. Perfect for multiple pairs 
                  or sharing with friends and family!
                </p>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-5xl font-black">$112.49</span>
                  <span className="text-2xl line-through opacity-60">$149.97</span>
                </div>
                <button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-xl">
                  Get Multi-Pack Deal
                </button>
              </div>
              <div className="flex items-center justify-center">
                <img 
                  src="/src/assets/images/packaing_box.jpg" 
                  alt="REVN Multi-Pack Bundle"
                  className="w-80 h-80 object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              What's Included in Your Kit
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for professional shoe care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="mb-4 flex justify-center">
                <img 
                  src="/src/assets/images/premium_form_bottle.jpg" 
                  alt="Premium Cleaning Foam"
                  className="w-32 h-32 object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Premium Cleaning Foam</h3>
              <p className="text-gray-600 leading-relaxed">
                250ml of our professional-grade cleaning formula. pH-balanced, biodegradable, 
                and safe for all shoe materials.
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="text-7xl mb-4">🖌️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Soft-Bristle Brush</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional cleaning brush with soft bristles that won't damage delicate 
                materials while effectively removing dirt.
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="text-7xl mb-4">🧽</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Microfiber Cloth</h3>
              <p className="text-gray-600 leading-relaxed">
                Premium ultra-soft microfiber cloth for gentle wiping and buffing. 
                Reusable and machine washable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Why Buy From Us?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600 text-sm">On orders over $30</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Money Back Guarantee</h3>
              <p className="text-gray-600 text-sm">30-day returns</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">2-3 business days</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Here to help anytime</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
