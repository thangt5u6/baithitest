// // src/components/Home.tsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const products = [
//   { id: 1, name: 'Sản phẩm 1', price: 100000 },
//   { id: 2, name: 'Sản phẩm 2', price: 200000 },
//   { id: 3, name: 'Sản phẩm 3', price: 300000 },
//   { id: 4, name: 'Sản phẩm 4', price: 400000 },
// ];

// const Home: React.FC = () => {
//   const [cart, setCart] = useState<any[]>([]);
//   const [message, setMessage] = useState<string>(''); // Thông báo khi thêm sản phẩm
//   const navigate = useNavigate(); // Hook để điều hướng

//   const addToCart = (product: { id: number; name: string; price: number }) => {
//     setCart([...cart, product]);
//     setMessage(`${product.name} đã được thêm vào giỏ hàng!`);
//     setTimeout(() => setMessage(''), 3000); // Ẩn thông báo sau 3 giây
//   };

//   const handleCheckout = () => {
//     // Kiểm tra xem giỏ hàng có sản phẩm trước khi chuyển
//     if (cart.length > 0) {
//       navigate('/checkout', { state: { cart } });
//     } else {
//       alert('Giỏ hàng của bạn trống!');
//     }
//   };

//   return (
//     <div>
//       <h2>Trang Chủ</h2>
//       <h3>Danh sách sản phẩm</h3>
      
//       {message && <div style={{ color: 'green', marginBottom: '10px' }}>{message}</div>}

//       <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//         {products.map((product) => (
//           <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '200px', borderRadius: '8px' }}>
//             <h4>{product.name}</h4>
//             <p>Giá: {product.price.toLocaleString()} VND</p>
//             <button onClick={() => addToCart(product)}>Thêm vào giỏ hàng</button>
//           </div>
//         ))}
//       </div>

//       <div>
//         <h3>Giỏ hàng ({cart.length} sản phẩm)</h3>
//         <ul>
//           {cart.map((product, index) => (
//             <li key={index}>{product.name} - {product.price.toLocaleString()} VND</li>
//           ))}
//         </ul>
//       </div>

//       {cart.length > 0 && (
//         <button onClick={handleCheckout} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', borderRadius: '5px' }}>
//           Thanh toán
//         </button>
//       )}
//     </div>
//   );
// };

// export default Home;
