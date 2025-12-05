import clsx from 'clsx';
import { useEffect } from 'react';
import lazysizes from 'lazysizes'

function Image({
  url = null,
  alt = '',
  className = '',
  imageClass = '',
  width = null,
  height = null,
  sizes = [180, 320, 480, 640, 768, 1080, 1440, 2160, 2880],
  isLazy = true,
  isCover = true
}) {
  useEffect(() => {
    let lazySizesInstance
    lazysizes.init()
    if (window.lazySizes) lazySizesInstance = window.lazySizes.init()

    return () => {
      if (lazySizesInstance) {
        lazySizesInstance.destroy()
      }
    }
  }, [])

  const getSrcset = (imageUrl) => {
    if (!imageUrl) return GM_STATE.shopify.defaultImage
    if (!width) return imageUrl

    return sizes.reduce((acc, size) => {
      if (size <= width) acc.push(`${imageUrl}&width=${size} ${size}w`)

      return acc
    }, [])
    .join(',')
  }

   const srcsetString = getSrcset(url)

   return (
    <figure className={`relative ${className}`}>
      <picture>
        {isLazy ? (
          <source media="(min-width: 0px)" data-srcset={srcsetString} />
          ) : (
            <source media="(min-width: 0px)" srcSet={srcsetString} />
          )}
        <img
          src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNGOUY5RjkiIC8+PC9zdmc+"
          className={clsx(isCover ? 'object-cover' : 'object-contain', isLazy && 'lazyload', imageClass)}
          data-sizes="auto"
          data-src={url}
          width={width}
          height={height}
          alt={alt}
          loading={isLazy ? 'lazy' : 'eager'}
          fetchpriority={isLazy ? 'auto' : 'high'}
        />
      </picture>
    </figure>
   )   
}

export default Image