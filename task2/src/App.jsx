import Pet from "./components/Pet";

//მხოლოდ Pet.js ფაილში იმუშავეთ

function App() {
  return (
    <div className="app">
      <header className="banner">
        <h1>Pet Store</h1>
        <p>Find your new best friend!</p>
      </header>

      <main className="pet-list">
        {pets.map((pet) => (
          <Pet key={pet.name} name={pet.name} image={pet.image} />
        ))}
      </main>
    </div>
  );
}

export default App;

const pets = [
  {
    name: "Cat",
    image: "https://images.unsplash.com/photo-1604967431505-b534f35c5541?w=600",
  },
  {
    name: "Dog",
    image:
      "https://image13.photobiz.com/10309/7_20201030141208_11345381_xlarge.jpg",
  },
  {
    name: "Snake",
    image: "https://images.unsplash.com/photo-1729072986528-6baac79be36e?w=600",
  },
];
