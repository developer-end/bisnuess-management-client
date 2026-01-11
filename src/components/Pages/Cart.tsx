import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Button,
  Paper,
  IconButton,
  TextField,
  Divider,
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import {
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  selectIsCartEmpty,
} from '../../service/cart/selectors';
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from '../../service/cart/cartSlice';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const isCartEmpty = useSelector(selectIsCartEmpty);

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleRemoveItem = (productId: number, productTitle: string) => {
    dispatch(removeFromCart(productId));
    toast.info(`Removed ${productTitle} from cart`, {
      position: 'bottom-right',
      autoClose: 2000,
    });
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number, maxStock: number) => {
    if (newQuantity < 1) {
      return;
    }
    if (newQuantity > maxStock) {
      toast.warning(`Only ${maxStock} items available in stock`, {
        position: 'bottom-right',
        autoClose: 2000,
      });
      return;
    }
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear the cart?')) {
      dispatch(clearCart());
      toast.success('Cart cleared successfully', {
        position: 'bottom-right',
        autoClose: 2000,
      });
    }
  };

  const handleCheckout = () => {
    toast.info('Checkout feature coming soon!', {
      position: 'bottom-right',
      autoClose: 3000,
    });
  };

  // Calculate item price with discount
  const getItemPrice = (item: typeof cartItems[0]) => {
    const price = item.product.price || 0;
    const discount = item.product.discountPercentage || 0;
    return price * (1 - discount / 100);
  };

  // Empty Cart State
  if (isCartEmpty) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
          px: 3,
        }}
      >
        <ShoppingCartIcon
          sx={{
            fontSize: 120,
            color: 'var(--color-antique-gold)',
            opacity: 0.5,
            mb: 3,
          }}
        />
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            color: 'var(--text-primary)',
            mb: 2,
          }}
        >
          Your cart is empty
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'var(--text-primary)',
            opacity: 0.7,
            mb: 4,
          }}
        >
          Add some products to get started!
        </Typography>
        <Button
          variant="contained"
          onClick={handleContinueShopping}
          sx={{
            backgroundColor: 'var(--color-antique-gold)',
            color: '#000',
            fontWeight: 600,
            px: 4,
            py: 1.5,
            '&:hover': {
              backgroundColor: 'rgba(201, 176, 55, 0.9)',
            },
          }}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  // Cart with Items
  return (
    <Box sx={{ width: '100%', py: 4, px: { xs: 2, md: 4 } }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
        </Typography>
        <Button
          variant="outlined"
          onClick={handleClearCart}
          sx={{
            color: 'var(--color-antique-gold)',
            borderColor: 'var(--color-antique-gold)',
            '&:hover': {
              borderColor: 'var(--color-antique-gold)',
              backgroundColor: 'rgba(201, 176, 55, 0.08)',
            },
          }}
        >
          Clear Cart
        </Button>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
        }}
      >
        {/* Cart Items - 2/3 width on desktop */}
        <Box>
          <Paper
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: 2,
              p: 2,
            }}
          >
            {cartItems.map((item, index) => {
              const itemPrice = getItemPrice(item);
              const itemTotal = itemPrice * item.quantity;

              return (
                <Box key={item.product.id}>
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 2,
                      py: 2,
                    }}
                  >
                    {/* Product Image */}
                    <Box
                      component="img"
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      sx={{
                        width: 120,
                        height: 120,
                        objectFit: 'cover',
                        borderRadius: 1,
                        flexShrink: 0,
                      }}
                    />

                    {/* Product Details */}
                    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {/* Title and Brand */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          fontSize: { xs: '1rem', sm: '1.25rem' },
                        }}
                      >
                        {item.product.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'var(--text-primary)',
                          opacity: 0.7,
                        }}
                      >
                        {item.product.brand}
                      </Typography>

                      {/* Price */}
                      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            color: 'var(--color-antique-gold)',
                          }}
                        >
                          ${itemPrice.toFixed(2)}
                        </Typography>
                        {item.product.discountPercentage && item.product.discountPercentage > 0 && (
                          <Typography
                            variant="body2"
                            sx={{
                              textDecoration: 'line-through',
                              color: 'var(--text-primary)',
                              opacity: 0.5,
                            }}
                          >
                            ${item.product.price?.toFixed(2)}
                          </Typography>
                        )}
                      </Box>

                      {/* Quantity Controls and Delete */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          mt: 'auto',
                        }}
                      >
                        {/* Quantity Controls */}
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid rgba(201, 176, 55, 0.3)',
                            borderRadius: 1,
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleUpdateQuantity(
                                item.product.id,
                                item.quantity - 1,
                                item.product.stock || 0
                              )
                            }
                            disabled={item.quantity <= 1}
                            sx={{ color: 'var(--text-primary)' }}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <TextField
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (!isNaN(val)) {
                                handleUpdateQuantity(item.product.id, val, item.product.stock || 0);
                              }
                            }}
                            size="small"
                            sx={{
                              width: 50,
                              '& .MuiOutlinedInput-root': {
                                '& fieldset': { border: 'none' },
                              },
                              '& .MuiInputBase-input': {
                                textAlign: 'center',
                                color: 'var(--text-primary)',
                                fontWeight: 600,
                                padding: '4px',
                              },
                            }}
                          />
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleUpdateQuantity(
                                item.product.id,
                                item.quantity + 1,
                                item.product.stock || 0
                              )
                            }
                            disabled={item.quantity >= (item.product.stock || 0)}
                            sx={{ color: 'var(--text-primary)' }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>

                        {/* Stock Info */}
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'var(--text-primary)',
                            opacity: 0.6,
                          }}
                        >
                          {item.product.stock} in stock
                        </Typography>

                        {/* Item Total */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            ml: 'auto',
                          }}
                        >
                          ${itemTotal.toFixed(2)}
                        </Typography>

                        {/* Delete Button */}
                        <IconButton
                          onClick={() => handleRemoveItem(item.product.id, item.product.title)}
                          sx={{
                            color: '#ef4444',
                            '&:hover': {
                              backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            },
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                  {index < cartItems.length - 1 && <Divider sx={{ borderColor: 'rgba(201, 176, 55, 0.2)' }} />}
                </Box>
              );
            })}
          </Paper>

          {/* Continue Shopping Button */}
          <Button
            variant="outlined"
            onClick={handleContinueShopping}
            sx={{
              mt: 2,
              color: 'var(--color-antique-gold)',
              borderColor: 'var(--color-antique-gold)',
              '&:hover': {
                borderColor: 'var(--color-antique-gold)',
                backgroundColor: 'rgba(201, 176, 55, 0.08)',
              },
            }}
          >
            Continue Shopping
          </Button>
        </Box>

        {/* Order Summary - 1/3 width on desktop */}
        <Box>
          <Paper
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: 2,
              p: 3,
              position: { md: 'sticky' },
              top: 24,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: 'var(--text-primary)',
                mb: 3,
              }}
            >
              Order Summary
            </Typography>

            {/* Subtotal */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography sx={{ color: 'var(--text-primary)' }}>
                Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})
              </Typography>
              <Typography sx={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                ${cartTotal.toFixed(2)}
              </Typography>
            </Box>

            {/* Shipping */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography sx={{ color: 'var(--text-primary)' }}>Shipping</Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  color: 'var(--color-antique-gold)',
                }}
              >
                FREE
              </Typography>
            </Box>

            <Divider sx={{ borderColor: 'rgba(201, 176, 55, 0.3)', my: 2 }} />

            {/* Total */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                Total
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: 'var(--color-antique-gold)',
                }}
              >
                ${cartTotal.toFixed(2)}
              </Typography>
            </Box>

            {/* Checkout Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={handleCheckout}
              sx={{
                backgroundColor: 'var(--color-antique-gold)',
                color: '#000',
                fontWeight: 600,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': {
                  backgroundColor: 'rgba(201, 176, 55, 0.9)',
                },
              }}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default Cart;
