function Favourites({ favourites, removeFromFavourites }) {
  return (
    <div className="favourites-page">
      <h1 className="favourites-title">My Favourites</h1>
      <p>Your favourite products will appear here.</p>
      {favourites.map((product) => {
        return (
          <div className="favourite-product" key={product.id}>
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name} />
            <p>{product.price}</p>
            <p>{product.category}</p>
            <button onClick={() => removeFromFavourites(product.id)}>
              Remove from Favourites
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Favourites;
