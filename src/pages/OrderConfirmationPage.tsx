import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export const OrderConfirmationPage = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('posterized_orders') || '[]');
    const foundOrder = orders.find((o: any) => o.orderId === orderId);
    setOrder(foundOrder);
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <button
          onClick={() => navigate('/')}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
        >
          Go to Homepage
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-bold">{order.orderId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tracking ID</p>
            <p className="font-bold">{order.trackingId}</p>
          </div>
        </div>

        <div className="border-t pt-4 mb-4">
          <h3 className="font-semibold mb-2">Shipping Address</h3>
          <p className="text-gray-700">
            {order.name}<br />
            {order.address}<br />
            {order.city}, {order.state} - {order.pincode}<br />
            Phone: {order.phone}
          </p>
        </div>

        <div className="border-t pt-4 mb-4">
          <h3 className="font-semibold mb-2">Order Items</h3>
          <div className="space-y-3">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="font-semibold">{item.product.title}</p>
                  <p className="text-sm text-gray-600">
                    {item.size} × {item.quantity}
                  </p>
                  <p className="font-bold">₹{item.subtotal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>₹{order.total}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span className={order.shippingCost === 0 ? 'text-green-600 font-semibold' : ''}>
              {order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost}`}
            </span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t pt-2">
            <span>Total</span>
            <span>₹{order.total + order.shippingCost}</span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold mb-2">📱 WhatsApp & Email Notifications</h3>
        <p className="text-sm text-gray-700">
          We've sent order confirmation to your email ({order.email}) and WhatsApp ({order.phone}).
          You'll receive updates when your order is shipped!
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/')}
          className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700"
        >
          Continue Shopping
        </button>
        <button
          onClick={() => navigate(`/track-order/${order.trackingId}`)}
          className="flex-1 border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-bold hover:bg-purple-50"
        >
          Track Order
        </button>
      </div>
    </div>
  );
};
