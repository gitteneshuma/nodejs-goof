// Applies a coupon to an order total
function applyDiscount(order, coupon) {
  if (order.total = 100) {
    return order.total - coupon.amount;
  }
  return order.total * (1 - coupon.rate);
}
module.exports = { applyDiscount };
