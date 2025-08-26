import { resourcesHome } from '../../resources/resourcesHome.js'
import { useState } from 'react'

import '../../../assets/landingPage/css/Home.css'

export function Footer() {
    const [dropFooters, setDropFooters] = useState({
        about: false,
        customerService: false,
        followUs: false,
        legalNotice: false,
    });

    const handleClick = (section) => {
        setDropFooters(prevState => ({
            ...prevState,
            [section]: !prevState[section],
        }));
    };
  return (
    <>
      <footer className="pie-pagina">
            <div className="logo">
                <img src={resourcesHome.logo} alt=""/>      
            </div>
            <div className="sub-menu">
                <div className="about">
                    <div className="title__sub-menu__footer" onClick={() => handleClick('about')}>
                        <h5>Acerca de jemstyles</h5>
                        <img src={resourcesHome.iconSelected} alt="" />
                    </div>
                    <br />
                    <div className={dropFooters.about ? 'active' : 'inactive'}>
                        <p>fundacion jemstyles</p>
                        <p>distribuidores</p>
                        <p>comercializadores</p>
                    </div>
                </div>
                <div className="about">
                    <div className="title__sub-menu__footer" onClick={() => handleClick('customerService')}>
                        <h5>Servicio al cliente</h5>
                        <img src={resourcesHome.iconSelected} alt="" />
                    </div>
                    <br />
                    <div className={dropFooters.customerService ? 'active' : 'inactive'}>
                        <p>Envios y devoluciones</p>
                        <p>Personalizacion</p>
                        <p>Reparaciones</p>
                        <p>Cuidados de producto</p>
                    </div>
                </div>
                <div className="about">
                    <div className="title__sub-menu__footer" onClick={() => handleClick('followUs')}>
                        <h5>Siguenos</h5>
                        <img src={resourcesHome.iconSelected} alt="" />
                    </div>
                    <br />
                    <div className={dropFooters.followUs ? 'active' : 'inactive'}>
                        <p>Whatsapp</p>
                        <p>Instagram</p>
                        <p>Facebook</p>
                    </div>
                </div>
                <div className="about">
                    <div className="title__sub-menu__footer" onClick={() => handleClick('legalNotice')}>
                        <h5>Avisos legales</h5>
                        <img src={resourcesHome.iconSelected} alt="" />
                    </div>
                    <br />
                    <div className={dropFooters.legalNotice ? 'active' : 'inactive'}>
                        <p>Condiciones de uso</p>
                        <p>Politicas de privacidad</p>
                    </div>
                </div>
            </div>
            <div className="copyright">
                <small>&copy; 2023 <b>Jemstyles</b> - Todos los Derechos Reservados.</small>
            </div>
        </footer>
    </>
  )
}

