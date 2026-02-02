
interface cardProp {
    name:string;
    price:number;
    rating:number;
    isAvailable: boolean;
}
const Card = ({name,price,rating, isAvailable}:cardProp) => {
  return (
    <div>
        <div>
            <h2>
            Name:    {name}
            </h2>
            <div>
                <h3>
                Price: {price}
                </h3>
                <h3> Rating: {rating}</h3>
                <p>
                Is Available {isAvailable && "Yes"}
                </p>
            </div>

        </div>
    </div>
  )
}

export default Card