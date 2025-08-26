import { resourcesHome } from '../../resources/resourcesHome'
import { Routing } from '../../../services/Routing'
import { ShoppingBag } from '../products/ShoppingBag'
import { Link, useLocation } from 'react-router-dom'
import { useState,useEffect } from 'react'
import Axios from 'axios'
import Cookies from 'js-cookie'

import { useContext } from 'react'
import { ContadorContext } from '../../logic/ContadorContext'

export function Header(){
    const newRoute = useLocation();
    const locate = newRoute.pathname; // Retorna el pathname
    const getCookie = Cookies.get('token_session');
    const [productsWishList, setProductsWishList] = useState([])
    const [productsCart, setProductsCart] = useState([])
    const [isActiveNav, setIsActiveNav] = useState(false);
    const [openShoppingBag, setOpenShoppingBag] = useState(false);
    const [locateNav, setLocateNav] = useState(locate);
    const { contador, refreshBag, setRefreshBag } = useContext(ContadorContext)
    const handleChangeWishListNav = async () => {
        try {
            const response = await Axios.get('https://jemstylesback-production.up.railway.app/readProductsWishtList',{
                params: {
                    token_session:getCookie
                }
            });

            setProductsWishList(response.data)

        } catch (error) {
            console.error("Error al renderizar:", error);
        }
    }

    const handleGetCountBags = async () => {
        try {
            const response = await Axios.get('https://jemstylesback-production.up.railway.app/readCountProductsCart',{
                params: {
                    token_session:getCookie
                }
            });

            setProductsCart(response.data[0].cantidad)

        } catch (error) {
            console.error("Error al renderizar:", error);
        }
    }

    const toggleOpenBag = () => {
        setRefreshBag(refreshBag+1)
        setOpenShoppingBag(!openShoppingBag);
    };

    const handleClickNav = () => {
        setIsActiveNav(prevState => !prevState); // Cambia el estado de isActiveNav
    };
    
    useEffect(() => {
        handleChangeWishListNav()
        handleGetCountBags()

        if (locate !== locateNav) {
            setIsActiveNav(false); // Cierra el nav si la ruta ha cambiado
            setLocateNav(locate); // Actualiza el estado de la ruta
        }
    }, [locate, locateNav,contador, refreshBag]); // Dependencias del efecto


    return(
        <>
            <header className="encabezado">
                <nav className="nav">
                    <div className="contain-nav-search">
                        <button className='dropdown-list content-nav' onClick={handleClickNav}>
                            <img src={resourcesHome.iconNav} alt="navbar" title="Menu"/>
                            <span>Menú</span>
                        </button>
                        <button className='dropdown-list search-nav'>
                            <img src={resourcesHome.iconSearch} alt="" title="Buscar producto"/>    
                            <span>Buscar</span>
                        </button>
                    </div>
                    <div className="contain-nav-logo">
                        <Link to="/"><img src={resourcesHome.logo} alt="" className="logo"/></Link>
                    </div>
                    <div className="contain-shopping-nav">
                        <button className="dropdown-list contact-client-nav">
                            <span className="contact-nav">Llámenos</span> 
                        </button>
                        <button className="dropdown-list wish-list">
                            {
                                productsWishList && productsWishList.length > 0 
                                ? <Link to="/wishlist"><img src={resourcesHome.iconHeartActive} alt="" title="Lista de deseos" className="icon-heart"/></Link>
                                : <Link to="/wishlist"><img src={resourcesHome.iconHeartDisActive} alt="" title="Lista de deseos" className="icon-heart"/></Link>
                            }
                            
                        </button>
                        <button className="dropdown-list">
                            <Link to='/login'><img src={resourcesHome.iconLogin} alt="" title="Login"/></Link>
                        </button>
                        <button className="dropdown-list" onClick={toggleOpenBag}> 
                            {typeof productsCart === 'number' && productsCart > 0 && (
                                <div className="notification-amount_products">
                                    <small>{productsCart}</small>
                                </div>
                            )}
                            <img src={resourcesHome.iconCart} alt="Carrito de compras" title="carrito de compras"/>
                        </button>
                    </div>
                </nav>
                <div className="input-search-responsive">
                    <input type="text" name="" id="" placeholder='Búscar un producto' className='search-product' />
                </div>
                <div className={isActiveNav ? 'nav-movile-active' : 'nav-movile-inactive'}>
                    <nav className='sub-menu-vertical'>
                        <button className='dropdown-list nav-activated' onClick={handleClickNav}>
                            <img src={resourcesHome.iconClose} alt="navbar" title="Menu"/>
                            <span>Cerrar</span>
                        </button>
                        <div className="contain-links">
                            <div className="link__sub-menu">
                                <Link to="/" className='link'><p>Home</p></Link>
                            </div>
                            <div className="link__sub-menu">
                                <Link to={`/products/1,2,3`} className='link'><p>New arrivals</p></Link>
                            </div>
                            <div className="link__sub-menu">
                                <Link to={'/products/1'} className='link'><p>Camisas</p></Link>
                            </div>
                            <div className="link__sub-menu">
                                <Link to={'/products/2'} className='link'><p>Hoodies</p></Link>
                            </div>
                            <div className="link__sub-menu">
                                <p className='link'>Perfumes</p>
                            </div>
                            <div className="link__sub-menu">
                                <p className='link'>Servicios</p>
                            </div>
                            <hr className='separed-links'/>
                            <div className="content-add">
                                <span>Enviar a: Colombia</span>
                                <Link to="/wishlist" className='redirect-submenu'><span>Lista de deseos</span></Link>
                                <span>¿Como podemos ayudarle?</span>
                                <span className='redirect-submenu'>+57 312 801 3472</span>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>
            <ShoppingBag openShoppingBag={openShoppingBag} toggleOpenBag={toggleOpenBag} />
            <Routing/>
        </>
    )
}