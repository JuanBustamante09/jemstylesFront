import '../../../assets/detailsProducts/.'
import { resourcesHome } from '../../resources/resourcesHome'

export function detailsProducts(){
    return(
        <>
            <a href="productCamiseta.html" className="back-menu">← Regresar</a>
            <h1 className="title-detailsProducts">Detalles del producto.</h1> 
            <section className="details">
                <div className="reference-product">
                    <img src={resourcesHome.templateSueter} alt="" className="img-details"/>
                    <div className="color-option"></div>
                    <div className="color-option"></div>
                    <div className="color-option"></div>
                    <div className="color-option"></div>
                </div>
                <div className="details-product">
                    <h4 className="title-product">Camisa carmesi sete</h4>
                    <p className="price-product"><b>Precio:</b> $350.00</p>
                    <br/>
                    <p className="size-product"><b>Tallas: </b>
                        <select name="" id="" className="sizes-details">
                            <option value="Escoge una talla">Escoge una talla</option>
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                            <option value="XXL">XXL</option>
                        </select>
                    </p> 
                    <div className="wrapper">
                        <p className="count-product"><b>Cantidad: </b></p>
                        <span className="minus">-</span>
                        <span className="num">01</span>
                        <span className="plus">+</span>
                    </div>
                    <a href="" className="button-buy"><button>Agregar al carrito</button></a>
                </div>
                <div className="tips-cuidado">
                    <h4>Tips de cuidado</h4>
                    <ul>
                        <li>⬥ Revisa las etiquetas: antes de lavar cualquier prenda, revisa las etiquetas para conocer las instrucciones de lavado y asegurarte de no dañar las telas.</li>
                        <li>⬥ Separa la ropa: separa la ropa por colores y tipo de tela (prendas delicadas, toallas, ropa de cama, etc.) para evitar que se transfieran tintes o se dañen las telas.</li>
                        <li>⬥ Lava con agua fría: lava la ropa con agua fría para evitar que se encoja o pierda su forma original.</li>
                        <li>⬥ Usa detergente adecuado: utiliza un detergente suave y adecuado para el tipo de ropa que estás lavando, ya sea blanca, de color o delicada.</li>
                        <li>⬥ No sobrecargues la lavadora: evita sobrecargar la lavadora, ya que esto puede dañar la ropa y hacer que no se lave correctamente.</li>
                        <li>⬥ Trata las manchas antes del lavado: trata las manchas de forma específica antes de lavar la prenda para evitar que se fijen.</li>
                        <li>⬥ Usar secadora en moderación: utiliza la secadora en moderación o mejor aún, cuélgala en el tendedero para evitar dañar la ropa.</li>
                    </ul>
                </div>
                <div className="detalles-ropa">
                    <h4>Detalles del producto</h4>
                    <ul>
                        <li>⬥ 280 g/m²</li>
                        <li>⬥ 80% algodón / 20% poliéster</li>
                        <li>⬥ Capucha doble capa</li>
                        <li>⬥ Guía de tallas y Recomendaciones de cuidado</li>
                    </ul>
                </div>
            </section>
            <script src="js/detailsProducts.js"></script>
        </>
    )
}