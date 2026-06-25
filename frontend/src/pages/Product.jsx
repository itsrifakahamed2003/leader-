import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productsData, setProductsData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = () => {

    const product = products.find((item) => item._id === productId);

    if (product) {
      setProductsData(product);
      setImage(product.image[0]);
    }
  }

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productsData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>

          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>

            {productsData.image?.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt=""
              />
            ))}

          </div>

          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>

        </div>

        {/* Product Info */}
        <div className='flex-1'>

          <h1 className='font-medium text-2xl mt-2'>
            {productsData.name}
          </h1>

          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>
            {currency}{productsData.price}
          </p>

          <p className='mt-5 text-gray-500 md:w-4/5'>
            {productsData.description}
          </p>

          <div className='flex flex-col gap-4 my-8'>

            <p>Select Size</p>

            <div className='flex gap-2'>

              {productsData.sizes?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 ${item === size ? 'border-orange-500' : ''}`}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          <button onClick={() => addToCart(productsData._id, size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700' >
            ADD TO CART
          </button>

        </div>

      </div>

      {/* Description */}
      <div className='mt-20'>

        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>

        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>An e-commerce platform for buying and selling products online.</p>
          <p>E-commerce website typical features include product listings, shopping cart functionality, and secure checkout processes.</p>
        </div>

      </div>

      {/* Related Products */}
      <RelatedProducts
        category={productsData.category}
        subCategory={productsData.subCategory}
      />

    </div>

  ) : (
    <div>Loading...</div>
  )
}

export default Product