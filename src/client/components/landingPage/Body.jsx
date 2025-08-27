import { resourcesHome } from '../../resources/resourcesHome.js'
import { AssistentWhatsapp } from './AsistentWhatsapp.jsx'
import { SliderProducts } from '../products/SliderProducts.jsx'

import { Link } from 'react-router-dom'
import { Routing } from '../../../services/Routing.jsx'
import { useState, useEffect } from 'react';
import Axios from 'axios'
import cookies from 'js-cookie'
import { Products } from '../products/Products.jsx'

import '../../../assets/products/products.css'
import '../../../assets/landingPage/css/Home.css'

export function Body(){
  const getCookie = cookies.get('token_session');
  const categorie = "1,2,3"
  const tokenFromCookie = cookies.get('token_session');
        console.log('Token desde cookie:', tokenFromCookie);
  console.log('token home: '+getCookie)

  useEffect(() => {
    window.scrollTo(0, 0);
    Axios.get("https://jemstylesback-production.up.railway.app/login", { withCredentials: true })
      .then(response => {
        console.log('Login successful');// Muestra el token recibido
    })
    .catch(error => {
      console.error('Error during login:', error);
    });
  }, []);

  
    return(
        <>
            <main className="vista-central">
                <h1 className="slogan">
                    <p className="title-slogan">JEMSTYLES </p>
                    <br/>
                    <p className="text-slogan">Tu moda, tu personalidad, tu elección</p>
                    <img src={resourcesHome.iconWhatsappHome} alt="" className="redes"/>
                    <img src={resourcesHome.iconInstagram} alt="" className="redes"/>
                    <img src={resourcesHome.iconFacebook} alt="" className="redes"/>
                    <img src={resourcesHome.iconTikTok} alt="" className="redes"/>
                </h1>
                {/* <div>
                    <CountdownTimer
                    initialSeconds={3}
                    imageSrc={resourcesHome.preLoader}
                    videoSrc={resourcesHome.cover}
                    />
                </div> */}
                {/* <img src={resourcesHome.preLoader} className="video" alt="preLoader" /> */}
                <video controls preload="metadata" muted loop autoPlay className="video">
                    <source src={resourcesHome.cover} type="video/mp4" />
                </video>
                {/* <video src={resourcesHome.cover} preload="metadata" muted loop autoPlay className="video"></video> */}
            </main>
            <section className="products-contain section__home">
                <div className="categories-contain">
                    <div className="title-categories">
                        <h2>Shop By Categories</h2>
                        <hr className='separed-title'/>
                    </div>
                    <div className="card-categories">
                        <div className="card">
                            <img className='reference-card-categories' src={resourcesHome.templateExpoCollection} alt="" />
                             <Link to={`/products/1`} className='cta-categories'><button>SHIRT FEATURED</button></Link>
                        </div>
                        <div className="card">
                            <img className='reference-card-categories' src={resourcesHome.templateExpoHoodiesCollection} alt="" />                   
                            <Link to={`/products/2`} className='cta-categories'><button>HOODIES FEATURED</button></Link>  
                        </div>
                    </div>
                </div>

                <SliderProducts/>
                
                <article className='section-feactured'>
                    <h3 className='title-feactured'>Featured</h3>
                    <video src={resourcesHome.featured} preload="metadata" muted loop autoPlay className='video-featured'></video>
                </article>

                <div className="products-container">
                    <div className="title-products">
                        <h2>New Arrival</h2>
                        <hr className='separed-title'/>
                        <p>¡No pierdas la oportunidad de lucir genial y consigue ahora mismo la tuya!</p>
                    </div>
                    <Products limit={3}/>
                    <button className='cta-products-more'><Link to={`/products/1,2,3`} className='handleClick_redirect'>Ver mas</Link></button>
                </div>
            </section>
            {/* <!----------------whatsapp??-----------------------> */}   
            <AssistentWhatsapp/>
        </>
    )
}