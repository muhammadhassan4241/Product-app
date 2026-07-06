import React from "react";
function App() {
  let products = [
    { id: 101, title: "Apple iPhone 15", price: 285000, status: true },
    { id: 102, title: "Samsung Galaxy S24", price: 245000, status: true },
    { id: 103, title: "Dell XPS 13 Laptop", price: 395000, status: false },
    { id: 104, title: "Sony WH-1000XM5 Headphones", price: 98000, status: true },
    { id: 105, title: "Apple Watch Series 9", price: 145000, status: true },
    { id: 106, title: "LG 55-inch 4K Smart TV", price: 210000, status: false },
    { id: 107, title: "Canon EOS R50 Camera", price: 235000, status: true },
    { id: 108, title: "Logitech MX Master 3S Mouse", price: 32000, status: true },
  ];

  // 1
  let lowToHigh = [...products].sort((a, b) => a.price - b.price);

  // 2
let above45000 = [...products]
  .filter((p) => p.price > 45000)
  .sort((a, b) => b.price - a.price);

  // 3
  let increase10 = products.map((p) => ({
    ...p,
    price: p.price * 1.1,
  }));

  // 4
  let startsWithA = products.filter((p) =>
    p.title.toLowerCase().startsWith("a")
  );

  // 5
  let top3 = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // 6
  let average =
    products.reduce((sum, p) => sum + p.price, 0) / products.length;

  let labelPrice = products.map((p) => ({
    ...p,
    label: p.price > average ? "Above Average" : "Below Average",
  }));

  return (
    <>
      <h2>1. Low → High</h2>
      {lowToHigh.map((p) => (
        <p key={p.id}>
          {p.title} - {p.price}
        </p>
      ))}

      <h2>2. Price 45000 (High → Low)</h2>
      {above45000.map((p) => (
        <p key={p.id}>
          {p.title} - {p.price}
        </p>
      ))}

      <h2>3. Increased by 10%</h2>
      {increase10.map((p) => (
        <p key={p.id}>
          {p.title} - {Math.round(p.price)}
        </p>
      ))}

      <h2>4. Starts with A</h2>
      {startsWithA.map((p) => (
        <p key={p.id}>{p.title}</p>
      ))}

      <h2>5. Top 3 Expensive</h2>
      {top3.map((p) => (
        <p key={p.id}>
          {p.title} - {p.price}
        </p>
      ))}

      <h2>6. Above / Below Average</h2>
      {labelPrice.map((p) => (
        <p key={p.id}>
          {p.title} - {p.label}
        </p>
      ))}
    </>
  );
}

export default App;