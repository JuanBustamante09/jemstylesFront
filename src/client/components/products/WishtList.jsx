import '../../../assets/products/products.css'
import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'
import Cookies from 'js-cookie'
import Swal from 'sweetalert2';
import { ShoppingBag } from './ShoppingBag';
import { ContadorContext } from '../../logic/ContadorContext';
import { resourcesHome } from '../../resources/resourcesHome';


export function WishtList() {
    const [productWishList, setProductWishList] = useState([]);
    const pathUrlImage = 'https://jemstylesback-production.up.railway.app/'
    const getCookie = Cookies.get('token_session');
    const { refreshBag, setRefreshBag } = useContext(ContadorContext)
    const [openShoppingBag, setOpenShoppingBag] = useState(false);
    const [sizeWishList, setSizeWishList] = useState("")

    const toggleOpenBag = () => {
        setRefreshBag(refreshBag+1)
        setOpenShoppingBag(!openShoppingBag)
    }

    const getProductsWishList = () => {
        axios.get('https://jemstylesback-production.up.railway.app/readProductsWishtList',{
            params:{
                token_session: getCookie
            }
        }).then((response)=>{
            setProductWishList(response.data);
        });
    }

    const handleSubmitCartOfWishList = async (val) => {
        toggleOpenBag()

         try {
            const response = await axios.post("https://jemstylesback-production.up.railway.app/insertProductsCart", {
                size_selected: sizeWishList,
                cod_tblproducts: val.cod_product,
                cod_tblusers: getCookie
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
            console.error("Error al insertar:", error);
        }
    }

    const disActiveLiked = (val) => {
        axios.put('https://jemstylesback-production.up.railway.app/updateStateLiked',{
            liked: !val.liked,
            cod_product: val.cod_product,
            user_token: getCookie
        }).then(() => {
            getProductsWishList()
            setRefreshBag(refreshBag+1)
        })
    }

    const calculateDescuent = (valueGarment, valueDescuent) => {
        const totalDescuent = valueGarment - (valueGarment * valueDescuent / 100)

        return totalDescuent
    }

    useEffect(() =>{
        getProductsWishList()
    },[])
  return (
    <>
        <div className="products-contain section__products contain-products__wishlist">
        <h2 className='title__wishlist'>Lista de Deseos</h2>
            <div className="products-container">
                <div className="card-product">
                    {
                        productWishList.length > 0 ? (
                            productWishList.map((val) => (
                                <div className="card" key={val.cod_product}>
                                    {val.description == 'offert' ?
                                        <div className="stateProduct"><p>{val.new_offert}%</p></div>
                                        : <div className="stateProduct"><p>{val.description}</p></div>
                                    }
                                    <img className='reference-card-product' src={pathUrlImage+val.reference_product} alt="" />
                                    <div className="remove-product__wishlist" onClick={() => disActiveLiked(val)}>
                                        <img src={resourcesHome.iconClose} alt="" />
                                    </div>
                                    <div className="content-detail-product">
                                        <h4 className="title-detail-product">{val.title}</h4>
                                        <p className={val.new_offert ? 'price-detail-product offert_active' : 'offert_disactived'}>$ {(val.price).toLocaleString('es-ES')}</p>
                                        {val.new_offert > 0 && (
                                            <p className='price-detail-product_descuent'>
                                                $ {calculateDescuent(val.price, val.new_offert).toLocaleString('es-ES')}
                                            </p>
                                        )}
                                        <select 
                                            name="sizes" 
                                            className='size_selected' 
                                            id="" 
                                            onChange={(event)=>{
                                                setSizeWishList(event.target.value);
                                            }}>
                                            <option value="XL">XL</option>
                                            <option value="L">L</option>
                                            <option value="M">M</option>
                                            <option value="S">S</option>
                                        </select>
                                        <button className='btn-add-cart__wishlist' onClick={() => {handleSubmitCartOfWishList(val)}}>Agregar al carrito</button>
                                    </div>
                                </div>
                            )) 
                        ): (
                            <p className='not-found-prducts'>Agrega tus articulos favoritos para poder verlos aqui.</p>
                        )
                    }
                </div>
                <ShoppingBag openShoppingBag={openShoppingBag} toggleOpenBag={toggleOpenBag} stylesBag={'stylesDetailsProducts'}/>
            </div>  
        </div>
    </>
  )
}

