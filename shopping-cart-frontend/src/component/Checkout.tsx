// // src/components/Checkout.tsx
// import React from 'react';
// import { useLocation } from 'react-router-dom';

// const Checkout: React.FC = () => {
//   const location = useLocation(); // Hook để lấy giỏ hàng từ location
//   const cart = location.state?.cart || []; // Lấy giỏ hàng từ location state, nếu không có thì là mảng rỗng

//   // Kiểm tra xem cart có phải là một mảng không
//   if (!Array.isArray(cart)) {
//     console.error("Giỏ hàng không phải là mảng", cart);
//   }

//   const handlePayment = () => {
//     alert('Thanh toán thành công!');
//   };

//   return (
//     <div>
//       <h2>Trang Thanh Toán</h2>
//       <h3>Giỏ hàng ({cart.length} sản phẩm)</h3>
      
//       {/* Kiểm tra nếu giỏ hàng có sản phẩm */}
//       {cart.length > 0 ? (
//         <ul>
//           {cart.map((product, index) => (
//             <li key={index}>
//               {product.name} - {product.price.toLocaleString()} VND
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>Giỏ hàng của bạn đang trống.</p>
//       )}

//       {/* Hiển thị nút thanh toán chỉ khi có sản phẩm */}
//       {cart.length > 0 && (
//         <button onClick={handlePayment} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '5px' }}>
//           Thanh toán
//         </button>
//       )}
//     </div>
//   );
// };

// export default Checkout;
