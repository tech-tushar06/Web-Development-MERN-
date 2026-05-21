import Price from "./Price.jsx";
import "./Product.css";


function Product({ tittle , idx}) {
    let oldPrices = ["12,495" ,"11,900" , "1.599" , "599"];
    let newPrices = ["10,405" ,"9,400" , "1,399" , "12,599"];
    let description = [["8,000 DPI","Programmable Buttons"],["Intuitive Surafce","Designed for iPad Pro"],["Designed for iPad Pro","Intuitive Surface"],["Wirelss","Optical orientation"]];
    return (
        <div className="Product">
            <h4>{tittle}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    );
}

export default Product;