import Image from "./image-entry"
import QuantityInput from "./quantity-input-entry"

function CartItem({item}) {
  const { id, url, title, featured_image: featuredImage, options_with_values: optionsWithValues, quantity } = item

  console.log(quantity)
  return (
    <div class="p-5 border border-solid border-default flex">
      <div class="w-[220px] shrink-0">
        <Image
          key={id}
          url={featuredImage.url}
          width={featuredImage.width}
          height={featuredImage.height}
          alt={featuredImage.alt}
          className="aspect-square w-full m-0"
          imageClass="w-full aspect-square"
        />
      </div>
      <div className="flex flex-col">
        <div className="flex justify-between">
          <a href={url} className="text-base font-semibold text-primary-800">{item?.title}</a>
          <span className="text-base font-semibold text-primary-800">{item?.price}</span>
        </div>
        <div className="flex flex-col">
          {optionsWithValues.map((option) => ( 
            <div key={option.value}>
              {option.name} : {option.value}
            </div>
          ))}
        </div>
        <div>
          <QuantityInput
            quantity={quantity}
          />
        </div>
      </div>
    </div>
  )
}

export default CartItem