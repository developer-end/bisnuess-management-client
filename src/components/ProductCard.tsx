import { useDispatch, useSelector } from "react-redux";
import { Button } from "@mui/material";
import { ShoppingCart as ShoppingCartIcon } from "@mui/icons-material";
import { toast } from "react-toastify";
import type { ProductType } from "../types/product";
import { addToCart } from "../service/cart/cartSlice";
import { selectCartItemByProductId } from "../service/cart/selectors";


interface ProductCardProps {
  product: ProductType
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const cartItem = useSelector(selectCartItemByProductId(product.id));
  const isInCart = !!cartItem;
  const isOutOfStock = product.stock === 0 ||
                       product.availabilityStatus.toLowerCase().includes('out of stock');
  // Calculate discounted price if discount exists
  const hasDiscount = product.discountPercentage && product.discountPercentage > 0
  const discountedPrice = hasDiscount && product.price
    ? product.price * (1 - product.discountPercentage! / 100)
    : product.price

  // Status badge styling based on availability
  const getStatusBgColor = (status: string) => {
    if (status.toLowerCase().includes('in stock')) {
      return 'var(--color-status-success-bg)'
    } else if (status.toLowerCase().includes('low stock')) {
      return 'var(--color-status-warning-bg)'
    } else {
      return 'var(--color-status-error-bg)'
    }
  }

  const getStatusTextColor = (status: string) => {
    if (status.toLowerCase().includes('in stock')) {
      return 'var(--color-status-success-text)'
    } else if (status.toLowerCase().includes('low stock')) {
      return 'var(--color-status-warning-text)'
    } else {
      return 'var(--color-status-error-text)'
    }
  }

  // Handle Add to Cart
  const handleAddToCart = () => {
    if (isOutOfStock) return;
    dispatch(addToCart({ product, quantity: 1 }));
    toast.success(`Added ${product.title} to cart!`, {
      position: 'bottom-right',
      autoClose: 2000,
    });
  };

  // Render star rating
  const renderRating = (rating?: number) => {
    if (!rating) return null
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5

    return (
      <div className="flex items-center gap-1.5">
        <div className="flex gap-0.5" style={{ color: 'var(--color-luxury-gold-primary)', fontSize: '15px' }}>
          {[...Array(5)].map((_, i) => (
            <span key={i} style={{ lineHeight: 1 }}>
              {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '★' : '☆'}
            </span>
          ))}
        </div>
        <span
          className="text-xs"
          style={{
            color: 'var(--color-luxury-gold-primary)',
            fontWeight: 600,
            fontSize: 'var(--text-luxury-body-xs)',
            fontFamily: 'var(--font-luxury-body)'
          }}
        >
          ({rating.toFixed(1)})
        </span>
      </div>
    )
  }

  return (
    <article className="luxury-card overflow-hidden flex flex-col h-full group"  >
      {/* Product Image */}
    <div className="luxury-card-image-container relative" style={{ minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #FAFAF8 0%, #FFFFFF 100%)'}}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-[240px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          style={{ filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.06))' }}
        />
        {/* Discount Badge */}
        {hasDiscount && (
          <div
            className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--color-luxury-badge-gold)',
              color: 'var(--color-luxury-badge-text)',
              borderRadius: '4px',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
              fontFamily: 'var(--font-luxury-body)',
              letterSpacing: '0.08em'
            }}
          >
            {Math.round(product.discountPercentage!)}% OFF  
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="px-3 py-1 flex flex-col flex-grow" style={{ minHeight: '280px', fontFamily: 'var(--font-luxury-body)' }}>
        {/* Brand */}
        <p
          className="text-xs uppercase tracking-wider mb-1"
          style={{
            color: 'var(--color-luxury-text-secondary)',
            fontWeight: 300,
            letterSpacing: '0.05em'
          }}
        >
          {product.brand}
        </p>

        {/* Title */}
         <div
         className="
         font-semibold
         text-start
         text-[clamp(0.9rem,2.5vw,1.05rem)]
         leading-[1.4]
         line-clamp-2
         min-h-[3.2rem]
         box-border
         overflow-hidden
       "
          // className="text-base font-semibold line-clamp-2 mb-1"
          style={{
            color: 'var(--color-luxury-text-primary)',
            lineHeight: '1.5'
          }}
        >
          {product.title}
        </div> 

        {/* Rating */}
        <div className="mb-1">
          {renderRating(product.rating)}
        </div>

        {/* Price Section */}
        <div className="mb-1">
          <div className="flex items-baseline gap-2">
            <span
              className="text-xl font-bold"
              style={{ color: 'var(--color-luxury-gold-primary)' }}
            >
              ${discountedPrice?.toFixed(2)}
            </span>
            {hasDiscount && product.price && (
              <span
                className="text-sm line-through"
                style={{
                  color: 'var(--color-luxury-text-secondary)',
                  opacity: 0.6
                }}
              >
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Availability Status */}
        <div className="mt-1 mb-1">
          <span
            className="inline-block px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: getStatusBgColor(product.availabilityStatus),
              color: getStatusTextColor(product.availabilityStatus),
              borderRadius: '8px'
            }}
          >
            {product.availabilityStatus}
          </span>
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="contained"
          startIcon={<ShoppingCartIcon sx={{ fontSize: '16px' }} />}
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          fullWidth
          disableElevation
          sx={{
            mt: 2,
            py: 1.75,
            backgroundColor: isInCart
              ? 'var(--color-luxury-gold-secondary)'
              : 'var(--color-luxury-cta)',
            color: isInCart ? 'var(--color-luxury-text-primary)' : '#FFFFFF',
            fontWeight: 600,
            fontSize: '0.813rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            borderRadius: '8px',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              backgroundColor: isInCart
                ? '#D4CFC7'
                : 'var(--color-luxury-cta-hover)',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 16px rgba(201, 162, 77, 0.25)',
            },
            '&:active': {
              transform: 'translateY(0)',
            },
            '&:disabled': {
              backgroundColor: 'var(--color-luxury-cta-disabled)',
              color: '#FFFFFF',
              opacity: 0.6,
            },
          }}
        >
          {isInCart ? 'In Cart' : 'Add to Cart'}
        </Button>
      </div>
    </article>
  )
}

export default ProductCard
