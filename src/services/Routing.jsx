import { Routes, Route, Router, useLocation, Navigate } from "react-router-dom";
import { Products } from "../client/components/products/Products";
import { DetailsProducts } from "../client/components/products/DetailsProducts";
import { WishtList } from "../client/components/products/WishtList";
import { Body } from "../client/components/landingPage/Body";
import { Login } from "../client/components/landingPage/Login";
import { PanelAdmin } from "../client/components/admin/PanelAdmin";

export function Routing(){
    const newRoute = useLocation();
    const locate =  newRoute.pathname; // Retorna el pathname

    console.log(locate); // Muestra el pathname en la consola
    return( 
        <Routes>
            <Route index path="/" element={<Body/>}/>
            <Route path="/products/:categorie" element={<Products/>}/>
            <Route path="/detailsproducts" element={<DetailsProducts/>}/>
            <Route path="/wishlist" element={<WishtList/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/paneladmin" element={<PanelAdmin/>}/>
            <Route path='*' element={<h1 className="not-found">Not Found</h1>}/>
        </Routes>    
    )
}
