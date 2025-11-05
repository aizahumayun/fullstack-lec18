import { useState } from 'react'
import FoodCard from './FoodCard'
import type { FoodItemType } from '../types/types'

const FoodCardCollection = () => {
  const [addToCart, setAddToCart] = useState(0)

  const foodCards: FoodItemType[] = [{
    id: 1,
    imgSrc:
      'src/assets/kfc1.png',
    title: 'Value Bucket',
    description: 'Enjoy our signature fried chicken. Delicious & crispy...',
    price: 2050
  },
  {id: 2,
  imgSrc: 'src/assets/kfc2.png',
    title: 'Family Festival 3',
    description: 'An ultimate meal for the fam. It includes 4 Zinger burgers + 4...',
    price: 2590,
  },
  {id: 3,
  imgSrc: 'src/assets/kfc3.png',
    title: 'Xtreme Duo Box',
    description: 'The irresistible combo of 2 Signature Zingers + 2 pcs Hot &...',
    price: 1560,
  },
  {id: 4,
  imgSrc: 'src/assets/kfc4.png',
    title: 'Crispy Duo Box',
    description: 'Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large fries + 2...',
    price: 1350,
  },
 

]

  return (
    <div>
      <div className="pt-5 m-7">
  <div className="mb-3 text-center">Total: Rs. {addToCart}</div>
        <div className="flex gap-1.5  h-50 w-full p-0.5 items-center flex-wrap">
          {foodCards.map((foodCard) => (
            <FoodCard key={foodCard.id} data={foodCard} setAddToCart={setAddToCart} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FoodCardCollection
