import React from "react";
import "./App.css";

export default function Main() {
  return (
    <div>
      <nav>My Website</nav>

      <section className="hero">
        <h1>Welcome to My Website</h1>
        <p>This is my first React website.</p>
        <button onClick={() => alert("Welcome!")}>
          Get Started
        </button>
      </section>

      <footer>© 2026 My Website</footer>
    </div>
  );
}
// import React from "react";
// import "./App.css";

// export default function Main() {
//   return (
//     <div>
//       <nav>My Website</nav>

//       <section className="hero">
//         <h1>Welcome to My Website</h1>
//         <p>This is my first React website.</p>
//         <button onClick={() => alert("Welcome!")}>
//           Get Started
//         </button>
//       </section>

//       <footer>© 2026 My Website</footer>
//     </div>
//   );
// }
