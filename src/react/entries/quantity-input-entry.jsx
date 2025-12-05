function QuantityInput({  min = 0,
  max = 9999,
  quantity,
  setQuantity,
  disabled = false,
  classWrap = '',
  classButton = 'p-0',
  isLoading = false,
  title
}
) {
  console.log(quantity)
  return (
    <div className={`relative ${classWrap}`}>
      <div className="relative flex h-[34px] w-[110px] items-center justify-center gap-1 overflow-hidden border border-default">
        <button>-</button>
        <div className="relative flex-1 flex items-center justify-center">
          <input
            type="number"
            value={quantity}
            className="w-full border-none p-0 text-center text-xs text-primary-900 !shadow-none !ring-0"
            min={min}
            max={max}
          />
        </div>
        <button>+</button>
      </div>
    </div>
  )
}

export default QuantityInput