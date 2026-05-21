import Product from "./Product.jsx";

export default function ProductTab() {
    let styles = {
        display: "flex",
        flexwrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    };
    return (
        <div style={styles}>
            <Product tittle = "Logitech MX Master" idx = {0}/>
            <Product tittle = " Apple Pencil (2nd Gen)" idx = {1} />
            <Product tittle = "Zebronics Zeb-transformer" idx = {2}/>
            <Product tittle = "Petronics Toad 23"  idx = {3}/>
        </div>
    );
};