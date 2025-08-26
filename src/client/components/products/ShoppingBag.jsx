import { useState, useEffect, useContext } from 'react'
import { resourcesHome } from '../../resources/resourcesHome'
import { ContadorContext } from '../../logic/ContadorContext'
import Axios from 'axios'
import Cookies from 'js-cookie'
import Swal from 'sweetalert2'
import '../../../assets/products/shoppingBag.css'

export function ShoppingBag({ openShoppingBag, toggleOpenBag, stylesBag}) {
    const pathUrlImage = 'https://jemstylesback-production.up.railway.app/'
    const getCookie = Cookies.get('token_session');
    const [getDatos, setGetDatos] = useState([])
    const {refreshBag} = useContext(ContadorContext)
    const handleGetPedidosCart = async () =>{
        try {
            const response = await Axios.get("https://jemstylesback-production.up.railway.app/getPedidosCart",{
                params:{
                    user_token: getCookie
                }
            });
            setGetDatos(response.data)

        } catch (error) {
            console.error("Error al visualizar:", error);
        }
    }

    const removeProductsBag = (val) => {
        const productReference = pathUrlImage+val.reference_product
        Swal.fire({
            html: `
                <div style="padding: 2rem 0">
                    <h6 style="font-weight:600;"><i>¿Desea eliminar este artículo de tu carrito?</i></h6>
                    <div style="display:flex; align-items:center; gap:15px; margin:1.5rem 0 -1.5rem 0;">
                        <div>  
                            <img src="${productReference}" alt="Imagen" style="width:160px; height:170px; margin-left:20px;" />
                        </div>    
                        <div style="text-align:left; font-weight:bold;">
                            <small>${val.title}</small>
                            </br>
                            <small style="font-size:12px;">$ ${val.price.toLocaleString('es-ES')}.00 COP</small>
                        </div>
                    </div>
                </div>`,
            showCancelButton: true,
            confirmButtonColor: "#0bdb2eff",
            cancelButtonColor: "rgba(221, 7, 7, 1)",
            confirmButtonText: "Eliminar",
            cancelButtonText: "Cancelar",
            customClass: {
                confirmButton: 'confirmDelete-pedido',
                cancelButton: 'cancelDelete-pedido',
            }
        }).then((result) => {
            if (result.isConfirmed) {
                Axios.delete(`https://jemstylesback-production.up.railway.app/removeProductsBag/${val.cod_details_cart}`)
                .then(()=>{
                    handleGetPedidosCart()
                });
                Swal.fire({
                    text: "Articulo eliminado con exito.",
                    icon: "success",
                    timer: 3000
                });
            } 
        });

        
    }

    useEffect(()=>{
        handleGetPedidosCart()
    },[refreshBag])

    const totalPrice = getDatos.reduce((acc, val) => acc + (val.price * val.quantity_garment), 0);

  return (
    <div className={`${openShoppingBag ? 'shoppingBag-nav-actived' : 'shoppingBag-nav-close'} ${stylesBag}`}>
        <div className="contain-products-bag">
            <div className="header nav-bag">
                <h5>Carrito de compras</h5>
                <img src={resourcesHome.iconClose} alt="" onClick={toggleOpenBag}/>
            </div>
            {
                getDatos.map((val)=>(
                    <div className="products-bag" key={val.cod_details_cart}>
                        <div className="product">
                            <img src={pathUrlImage+val.reference_product} alt="" />
                            <div className="priceAndtitle__products-bag">
                                <h5>{val.title}</h5>
                                <hr className='separed_details-product'/>
                                <div className="details__size-color">
                                    <div className="color-garment">
                                        <small>color</small>
                                        <p>White</p>
                                    </div>
                                    <div className="size-garment">
                                        <small>Size</small>
                                        <p>{val.size_garment}</p>
                                    </div>
                                    
                                </div>
                                <div className="details__price-amount">
                                    <p><small>Cantidad:</small> {val.quantity_garment}</p>
                                    <p>$ {(val.price * val.quantity_garment).toLocaleString('es-ES')}.00 <small>COP</small></p>
                                </div>
                            </div>
                        </div>
                        <div className="remove-product__bag">
                            <img src={resourcesHome.iconClose} alt=""  onClick={() => removeProductsBag(val)}/>
                        </div>
                    </div>))
            }
                    <hr className="separed-products-bag" />
                    <div className="subtotal-bag">
                        <p>Total</p>
                        <p>$ {totalPrice.toLocaleString()}.00 <small>COP</small></p>
                    </div>
                    <div className="cta-shopping-bag">
                        <button>Ver el carrito</button>
                    </div>
                
        </div>
    </div>
  )
}

