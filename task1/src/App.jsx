import { useState } from "react";

function App() {
  const [number, setNumber] = useState(1);

  function plus() {
    setNumber(number + 1);
  }

  function minus() {
    setNumber(number - 1);
  }

  return (
    <>
      <nav>Admin Store</nav>
      <div className="container">
        <br />
        <div className="product">
          <img
            src="https://png.pngtree.com/png-clipart/20250809/original/pngtree-pink-flip-phone-cartoon-png-image_21657507.png"
            width={150}
          />
        </div>
        <div className="actions">
          <button className="plus" onClick={plus}>
            +
          </button>

          {0 >= number ? <p>out of stock</p> : null}
          {number ? <p>{number}</p> : null}

          <button className="minus" onClick={minus}>
            -
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
