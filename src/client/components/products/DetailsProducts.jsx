import { useContext, useState } from 'react'
import '../../../assets/products/detailsProducts.css'
import { resourcesHome } from '../../resources/resourcesHome'
import { ShoppingBag } from './ShoppingBag';
import { useLocation } from 'react-router-dom';
import { ContadorContext } from '../../logic/ContadorContext';
import axios from 'axios';
import Cookies from 'js-cookie'
import Swal from 'sweetalert2';
import { useEffect } from 'react';

export function DetailsProducts() {
    const pathUrlImage = 'https://jemstylesback-production.up.railway.app/'
    const user_token = Cookies.get('token_session');
    const location = useLocation();
    const { product } = location.state || {};
    const [sizeNav, setSizeNav] = useState(false);
    const { refreshBag, setRefreshBag } = useContext(ContadorContext)
    const [openShoppingBag, setOpenShoppingBag] = useState(false);
    const [tamañoSeleccionado, setTamañoSeleccionado] = useState('');
    const [dropDetails, setDropDetails] = useState({
        general: false,
        entregas: false,
        cuidados: false,
    });

    const toggleOpenBag = () => {
        setRefreshBag(refreshBag+1)
        setOpenShoppingBag(!openShoppingBag)
    }

    const handleClickNavSize = (tamaño) => {
        setTamañoSeleccionado(tamaño);
        setSizeNav(false); // Cierra el modal después de seleccionar un tamaño
    };

    const toggleSizeNav = () => {
        setSizeNav(!sizeNav);
    };

    const handleClickdropNav = (section) => {
        setDropDetails(prevState => ({
        ...prevState,
        [section]: !prevState[section],
    }));
    };

    const handleSubmitCart = async () => {
         try {
                const response = await axios.post("https://jemstylesback-production.up.railway.app/insertProductsCart", {
                    size_selected: tamañoSeleccionado,
                    cod_tblproducts: product.cod_product,
                    cod_tblusers: user_token
                });

                console.log("Respuesta del servidor:", response.data);
                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    width: '400px',
                    timer: 2000,
                    timerProgressBar: true,
                    customClass: {
                        title: 'my-swal-title',
                    },
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                });
                Toast.fire({
                    icon: "success",
                    title: "Se agrego a tu carrito exitosamente"
                });

            } catch (error) {
                console.error("Error al actualizar liked:", error);
            }
    }

    if (!product) {
    return <p>No se encontró el producto</p>;
  }

  useEffect(() =>{
    window.scrollTo(0, 0);
  },[])

  return (
      <div className='section__detailsProducts'>
          <div className="reference-product-shopping">
              <div className="product-faceInPerson">
                  <div className="drop-image">
                      <img src={pathUrlImage+product.reference_product} alt="" />
                  </div>
                  <div className="drop-image">
                      <img src={pathUrlImage+product.reference_product} alt="" />
                  </div>
                  <div className="drop-image">
                      <img src={pathUrlImage+product.reference_product} alt="" />
                  </div>
                  <div className="drop-image">
                      <img src={pathUrlImage+product.reference_product} alt="" />
                  </div>
              </div>
          </div>
          <div>
      {/* Más detalles */}
    </div>
          <div className="add-shopping-bag">
              <div className="content-shopping">
                  <h2>{product.title}</h2>
                  <div className="price">
                      <small><span>$ {(product.price).toLocaleString('es-ES')}.00</span> COP</small>
                      <small className="color">WHITE</small>
                  </div>
                  <div className="size-selected" onClick={toggleSizeNav}>
                      <button>Talla</button> 
                      <div>
                          <span className="size">{tamañoSeleccionado}</span>
                          <img src={resourcesHome.iconSelected} alt="" />
                      </div>
                  </div>
                  <div className="cta-add-bag" onClick={toggleOpenBag}>
                      <button onClick={handleSubmitCart}>Agregar al carrito</button>
                  </div>
                  <div className="description-shopping">
                      <div className="description general" onClick={() => handleClickdropNav('general')}>
                          <p>Descripcion</p>
                          <img src={resourcesHome.iconSelected} alt="" />
                      </div>
                      <div className={dropDetails.general ? "content-description-active" : "content-description-inactived"}>
                        <p>
                         ▪La colecccion de ropa Pre-Spring 2025 reinventa la iconografia modernista contemporanea a travez de sus diseños unicos que le dan a cada persona un estilo totalmente diferente al resto haciendo que resalte entre la multitud. <br /><br />
                         ▪ Coleccion PrePrimavera 2025 <br /><br />
                         ▪ Hecho en Colombia <br /><br />
                         ▪ Materiales: 75% lana, 25% nylon
                        </p>
                      </div>
                      <div className="description entregas" onClick={() => handleClickdropNav('entregas')}>
                          <p>Entregas y devoluciones</p>
                          <img src={resourcesHome.iconSelected} alt="" />
                      </div>
                      <div className={dropDetails.entregas ? "content-description-active" : "content-description-inactived"}>
                        <p>
                            ▪ Cambios y devoluciones gratis dentro de los 30 días. <br /><br />
                            ▪ Empaque original y 100% perzonalizado <br /><br />
                            ▪ Para realizar una devolucion o el cambio del producto se puede hacer de forma gratuita con Servicio al Cliente  al numero 800-999-1807.
                            ▪ El costo de envio es totalmente gratis. <br /><br />
                            ▪ Los pedidos pueden tardar maximo hasta 6 horas en procesarse, una vez que su pedido haya sido procesado, recibirá un correo electrónico confirmando que su pedido ha sido enviado.
                        </p>
                      </div>
                      <div className="description cuidados" onClick={() => handleClickdropNav('cuidados')}>
                          <p>Cuidado y Mantenimiento</p>
                          <img src={resourcesHome.iconSelected} alt="" />
                      </div>
                      <div className={dropDetails.cuidados ? "content-description-active" : "content-description-inactived"}>
                        <p>
                            ▪ Limpia unicamente las manchas <br /> <br />                            
                            ▪ Lavar a mano <br /> <br /> 
                            ▪ No usar blanqueador <br /> <br />   
                            ▪ No secar al sol <br /> <br /> 
                            ▪ No planchar <br /> <br /> 
                        </p>
                      </div>
                  </div>
              </div>
          </div>
          <div className={sizeNav ? 'active-modal__size-selected' : 'disactived-modal__size-selected'}>
              <div className="submodal-selected">
                  <div className="header-size">
                      <h5>Tallas</h5>
                      <img src={resourcesHome.iconClose} alt="" onClick={toggleSizeNav} />
                  </div>
                  <div className="list-size">
                      <div className="details-size" onClick={() => handleClickNavSize('S')}>
                          <p className='size'>S</p>
                          <p className='state'>Disponible</p>
                      </div>
                      <div className="details-size" onClick={() => handleClickNavSize('M')}>
                          <p className='size'>M</p>
                          <p className='state'>Disponible</p>
                      </div>
                      <div className="details-size" onClick={() => handleClickNavSize('L')}>
                          <p className='size'>L</p>
                          <p className='state'>Disponible</p>
                      </div>
                      <div className="details-size" onClick={() => handleClickNavSize('XL')}>
                          <p className='size'>XL</p>
                          <p className='state'>Disponible</p>
                      </div>
                  </div>
              </div>
          </div>
          <ShoppingBag openShoppingBag={openShoppingBag} toggleOpenBag={toggleOpenBag} stylesBag={'stylesDetailsProducts'}/>
      </div>
  );
}

