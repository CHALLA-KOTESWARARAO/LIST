// function App(){
//   const std=[
//     {name:"koti",age:23,city:"chirala"},
//     {name:"jogi",age:25,city:"bapatla"},
//     {name:"cherry",age:15,city:"Hyderabad"},
//     {name:"kr",age:20,city:"Hyderabad"},
//     {name:"king",age:24,city:"Bangaluru"},
//    ]
//    return <div>
//       <ul>
//         {std.map((st,index)=>(
//           <h1 key={index}>{st.name}-----{st.age}-----{st.city}</h1>
//         ))}
//       </ul>
//    </div>
// }
// export default App;

function App(){
const std=[
    {name:"koti",age:23,city:"chirala"},
    {name:"jogi",age:25,city:"bapatla"},
    {name:"cherry",age:15,city:"Hyderabad"},
    {name:"kr",age:20,city:"Hyderabad"},
    {name:"king",age:24,city:"Bangaluru"},
   ]
  return <div>
    <h1>STUDENT LIST</h1>
    <table border="1" cellPadding='20'>
    <tr>
      <th>NAME</th>
      <th>AGE</th>
      <th>CITY</th>
    </tr>
   {std.map((st,index)=>(
    
    <tr key={index}>
      <td>{st.name}</td>
      <td>{st.age}</td>
      <td>{st.city}</td>
      </tr>
   ))}
    </table>
  </div>
}

export default App;














// import lis from "./components/list";
// function App(){
//   const name=["koti","jogi","kr","king"]
//   const users = [
//     { id: 1, name: "Koti", age: 23 },
//     { id: 2, name: "Jogi", age: 24 },
//     { id: 3, name: "Kr", age: 22 },
//     { id: 4, name: "King", age: 25 }
//   ];
//   return <div>
//   <lis/>
//     <h1>hello</h1>
//     <h2>kr</h2>
//     {/* <h1>{name[0]}</h1>
//     <h1>{name[1]}</h1>
//     <h1>{name[2]}</h1>
//     <h1>{name[3]}</h1> */}
//     {name.map((name, index) => (
//           <h1 key={index}>{name}</h1>
//         ))}

// <ul>
//         {users.map((user,index) => (
//           <li key={index}>
//             <strong>{user.name}</strong> — Age: {user.age}
//           </li>
//         ))}
//       </ul>
//   </div>
// }
// export default App;

// function App() {
//   const Products=[
//     {name:CAMERA,
//       price:120,
//       imgurl:"https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg"
//     },
//     {name:Mobile,
//       price:140,
//       imgurl:"https://images.pexels.com/photos/50987/money-card-business-credit-card-50987.jpeg"
//     },
//     {name:watch,
//       price:100,
//       imgurl:"https://images.pexels.com/photos/6214452/pexels-photo-6214452.jpeg"
//     },
//     {name:wallet,
//       price:140,
//       imgurl:"https://images.pexels.com/photos/7289739/pexels-photo-7289739.jpeg"
//     },  
//   ]
//   return <div>
//     {

//     }
//   </div>
// }

// export default App

// function App() {
//   const Products = [
//     {
//       name: "MOBILE",
//       price: 120,
//       imgurl: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg"
//     },
//     {
//       name: "EAR BUDS",
//       price: 140,
//       imgurl: "https://rukminim2.flixcart.com/image/300/300/xif0q/headphone/r/3/g/-original-imah4d4k5s3wtupu.jpeg?q=90"
//     },
//     {
//       name: "LAPTOP",
//       price: 100,
//       imgurl: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/y/l/z/-original-imahgfdygxgqfwym.jpeg?q=70"
//     },
//     {
//       name: "WATCH",
//       price: 140,
//       imgurl: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg"
//     }
//   ];

//   return (
//     <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
//       {Products.map((product, index) => (
//         <div
//           key={index}>
//           <img
//             src={product.imgurl}
//             alt={product.name}
//             style={{ width: "100%", height: "150px", borderRadius: "10px" }}
//           />
//           <h3>{product.name}</h3>
//           <p>Price: ${product.price}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;
// function App() {
//   const Products = [
//     {
//       name: "CAMERA",
//       price: 120,
//       imgurl: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg"
//     },
//     {
//       name: "MOBILE",
//       price: 140,
//       imgurl: "https://images.pexels.com/photos/50987/money-card-business-credit-card-50987.jpeg"
//     },
//     {
//       name: "WATCH",
//       price: 100,
//       imgurl: "https://images.pexels.com/photos/6214452/pexels-photo-6214452.jpeg"
//     },
//     {
//       name: "WALLET",
//       price: 140,
//       imgurl: "https://images.pexels.com/photos/7289739/pexels-photo-7289739.jpeg"
//     }
//   ];

//   return (
//     <div>
//       <h2>Product List</h2>
//       {Products.map((product, index) => (
//         <div key={index}>
//           <img src={product.imgurl} alt={product.name} width="200" height="150" />
//           <h3>{product.name}</h3>
//           <p>Price: ${product.price}</p>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;
