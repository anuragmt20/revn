import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ProductDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    { src: "/src/assets/images/all_products.jpg", alt: "Complete Kit" },
    { src: "/src/assets/images/premium_form_bottle.jpg", alt: "Foam Bottle" },
    { src: "/src/assets/images/product_on_beach.jpg", alt: "Lifestyle Shot" }
  ];

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/shop')}
            className="bg-primary-600 text-white px-6 py-3 rounded-full hover:bg-primary-700"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center text-primary-600 hover:text-primary-700 mb-8 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-3xl p-8 flex items-center justify-center shadow-xl overflow-hidden">
              <img 
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                className="w-full h-96 object-contain"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {images.map((image, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-2 flex items-center justify-center cursor-pointer hover:shadow-md transition-shadow overflow-hidden ${
                    selectedImage === index ? 'border-2 border-primary-600' : 'border-2 border-transparent'
                  }`}
                >
                  <img 
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {product.popular && (
              <span className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            )}
            <h1 className="text-4xl md:text-5xl font-black text-gray-900">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600">(1,234 reviews)</span>
            </div>

            <div className="text-5xl font-black text-primary-600">${totalPrice}</div>

            <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>

            <div className="border-t border-b border-gray-200 py-6 space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Key Features:</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <svg
                      className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0"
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
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-primary-600 hover:text-primary-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-2xl font-bold text-gray-900 w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-primary-600 hover:text-primary-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Buy Button */}
            <div className="space-y-3">
              <button className="w-full bg-primary-600 text-white py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                Add to Cart - ${totalPrice}
              </button>
              <button className="w-full bg-gray-100 text-gray-900 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all duration-200">
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-2xl mb-1">🚚</div>
                <div className="text-xs font-semibold text-gray-900">Free Shipping</div>
                <div className="text-xs text-gray-600">Over $30</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">✓</div>
                <div className="text-xs font-semibold text-gray-900">30-Day Return</div>
                <div className="text-xs text-gray-600">Money Back</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">🔒</div>
                <div className="text-xs font-semibold text-gray-900">Secure Payment</div>
                <div className="text-xs text-gray-600">SSL Encrypted</div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Info Tabs */}
        <div className="mt-20">
          <div className="border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">How to Use</h3>
                <ol className="space-y-2 text-gray-600">
                  <li>1. Shake bottle well before use</li>
                  <li>2. Apply foam to dirty areas</li>
                  <li>3. Wait 30-60 seconds</li>
                  <li>4. Wipe clean with damp cloth</li>
                  <li>5. Let shoes air dry</li>
                </ol>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h3>
                <p className="text-gray-600 leading-relaxed">
                  Water, plant-based surfactants, biodegradable cleaning agents, 
                  natural fragrance, pH balancers. Free from harsh chemicals, 
                  bleach, and toxic substances.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Safe For</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Leather</li>
                  <li>✓ Suede</li>
                  <li>✓ Canvas</li>
                  <li>✓ Synthetic fabrics</li>
                  <li>✓ Mesh</li>
                  <li>✓ Rubber soles</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
