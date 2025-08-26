import { useState,useEffect } from 'react'
import { Await, Link, useLocation, useParams } from 'react-router-dom'
import { resourcesHome } from '../../resources/resourcesHome'
import { Routing } from '../../../services/Routing'
import Axios from 'axios'
import Cookies from 'js-cookie'
import Swal from 'sweetalert2'

import { useContext } from 'react'
import { ContadorContext } from '../../logic/ContadorContext'

import '../../../assets/products/products.css'


//import { Link } from 'react-router-dom'
//import { Routing } from '../../../services/routing'

export function Products({limit}){
    const pathUrlImage = 'https://jemstylesback-production.up.railway.app/'
    const getCookie = Cookies.get('token_session');
    const [activeFilters, setActiveFilters] = useState(false)
    const [prevState, setPrevState] = useState(null)
    const [productList, setProductList] = useState([]);
    const productsToShow = limit ? productList.slice(0, limit) : productList;
    const [selectedProducts, setSelectedProducts] = useState(false);
    const [listFilters, setListFilters] = useState({
        category: false,
        collection: false,
        tall: false,
        order: false,
    });
    const { contador, setContador} = useContext(ContadorContext)
    const { categorie } = useParams();
    console.log('token product:' +getCookie)

    const getProducts = () => {
    const defaultCategories = "1,2,3";
    const catsToUse = categorie && categorie.trim() !== "" ? categorie : defaultCategories;
    Axios.get("https://jemstylesback-production.up.railway.app/readProducts",{
        params:{
            user_token: getCookie,
            categories: catsToUse
        }
    })
    
    .then((response)=>{
      setProductList(response.data);
    });
    }

    const handleClickListFilters = (section) => {
        setListFilters(prevState => ({
            ...prevState,
            [section]: !prevState[section],
        }));
    };

    const handleClickFilters = () =>{
        setActiveFilters(!activeFilters)
    }
    /* const [file, setFile] = useState(null); */

    const handleClickLiked = async (event, product) => {
        event.preventDefault();
        const getCookie = Cookies.get('token_session');
        setPrevState(product.cod_product);
        const newLikedValue = !product.liked; // Calcula el nuevo valor liked que quieres guardar (invirtiendo el actual)
        setSelectedProducts(newLikedValue);
        console.log(product.liked)
        setContador(contador+1)
        console.log('render header: '+contador)

        if (product.liked == false) {
            try {
                const response = await Axios.post("https://jemstylesback-production.up.railway.app/insertStateLiked", {
                    liked: newLikedValue,
                    cod_product: product.cod_product,
                    user_token: getCookie
                });

                const Toast = Swal.mixin({
                toast: true,
                position: "top-start",
                showConfirmButton: false,
                width: '350px',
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
                title: "Se agrego a tu lista de deseos"
                });

                // Actualiza la lista local con el nuevo valor liked
                setProductList(prevList =>
                prevList.map(p =>
                    p.cod_product === product.cod_product
                    ? { ...p, liked: newLikedValue }
                    : p
                )
                );

            } catch (error) {
                console.error("Error al actualizar liked:", error);
            }
        }else{
            try {
                const response = await Axios.put("https://jemstylesback-production.up.railway.app/updateStateLiked", {
                    liked: newLikedValue,
                    cod_product: product.cod_product,
                    user_token: getCookie
                });
                console.log(response.data);

                setProductList(prevList =>
                prevList.map(p =>
                    p.cod_product === product.cod_product
                    ? { ...p, liked: newLikedValue }
                    : p
                )
                );
            } catch (error) {
                console.error("Error al actualizar el estado liked:", error);
            }
        }
        
    };

    const calculateDescuent = (valueGarment, valueDescuent) => {
        const totalDescuent = valueGarment - (valueGarment * valueDescuent / 100)

        return totalDescuent
    }

    useEffect(() => {
        window.scrollTo(0, 0); 
        getProducts();
    }, [categorie]);
    return(
        <>
        <div className="products-contain section__products">
            <div className='filter-setting' onClick={handleClickFilters}>
                <button>Filters <img src={resourcesHome.iconSetting} alt="" /></button>
            </div>
            <h2>New Products</h2>
            <div className={activeFilters ? 'navFilters-active' : 'navFilters-disactived'}>
                <div className="optionsFilters">
                    <div className="close-filters">
                        <h5>Mostrar filtros</h5>
                        <img src={resourcesHome.iconClose} alt="" onClick={handleClickFilters} />
                    </div>
                    <div className="links-filters">
                        <div className="dropdown-headers__filters">
                            <div className="open-list-filters" onClick={() => handleClickListFilters('category')}>
                                <h6>Categoria</h6>
                                <img src={resourcesHome.iconSelected} alt="" />
                            </div>
                            <div className={listFilters.category ? "active-list-filters" : "disactived-list-filters"}>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Camisas</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Hoodies</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Perfumes</span>
                                </div>
                                <hr className="separed-filters" />
                            </div>
                        </div>
                        <div className="dropdown-headers__filters">
                            <div className="open-list-filters" onClick={() => handleClickListFilters('collection')}>
                                <h6>Colección</h6>
                                <img src={resourcesHome.iconSelected} alt="" />
                            </div>
                            <div className={listFilters.collection ? "active-list-filters" : "disactived-list-filters"}>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Los dioses griegos</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>La Mollie</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Las sorneritas</span>
                                </div>
                                <hr className="separed-filters" />
                            </div>
                        </div>
                        <div className="dropdown-headers__filters">
                            <div className="open-list-filters" onClick={() => handleClickListFilters('tall')}>
                                <h6>Talla</h6>
                                <img src={resourcesHome.iconSelected} alt="" />
                            </div>
                            <div className={listFilters.tall ? "active-list-filters" : "disactived-list-filters"}>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>M</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>L</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>XL</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>XXL</span>
                                </div>
                                <hr className="separed-filters" />
                            </div>
                        </div>
                        <div className="dropdown-headers__filters">
                            <div className="open-list-filters" onClick={() => handleClickListFilters('order')}>
                                <h6>Ordenar por</h6>
                                <img src={resourcesHome.iconSelected} alt="" />
                            </div>
                            <div className={listFilters.order ? "active-list-filters" : "disactived-list-filters"}>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Recien llegados</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Precio mayor</span>
                                </div>
                                <div className="group-filters">
                                    <input className='check-filters' type="checkbox"/>
                                    <span>Precio menor</span>
                                </div>
                                <hr className="separed-filters" />
                            </div>
                        </div>
                    </div>
                    <div className="cta-filters">
                        <button>Quitar filtros</button>
                        <button onClick={handleClickFilters}>Aplicar filtros</button>
                    </div>
                </div>
            </div>

            <div className="products-container">
                <div className="card-product">
                    {
                        productsToShow.map((val) => (
                            <Link to="/detailsproducts" state={{ product: val }}  className="card" key={val.cod_product}>
                                <div>
                                    {val.description == 'offert' ?
                                        <div className="stateProduct"><p>{val.new_offert}%</p></div>
                                        : <div className="stateProduct"><p>{val.description}</p></div>
                                    }
                                    <img className='reference-card-product' src={pathUrlImage+val.reference_product} alt="" />
                                    <div className="content-detail-product">
                                        <h4 className="title-detail-product">{val.title}</h4>
                                        <img 
                                            className='active-liked' 
                                            src={val.liked ? resourcesHome.iconHeartActive : resourcesHome.iconHeartDisActive} 
                                            alt="" 
                                            onClick={(e) => handleClickLiked(e, val)} 
                                        />
                                        <p className={val.new_offert ? 'price-detail-product offert_active' : 'offert_disactived'}>$ {(val.price).toLocaleString('es-ES')}</p>
                                        {val.new_offert > 0 && (
                                            <p className='price-detail-product_descuent'>
                                                $ {calculateDescuent(val.price, val.new_offert).toLocaleString('es-ES')}
                                            </p>
                                        )}
                                        
                                    </div>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </div>
        </div>
        </>
    )
}