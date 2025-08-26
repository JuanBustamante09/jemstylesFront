import { useEffect, useState } from "react";
import { resourcesHome } from "../../resources/resourcesHome";
import '../../../assets/landingPage/css/whatsapp-asistent-css/whats.css'

export function AssistentWhatsapp() {
  const [openPopup, setOpenPopup] = useState(false)
    const closedPopup = 'disactived__chat-whatapp'
    const disactivedAnimate = 'animatedOff'

    const handleClick = () => {
        setOpenPopup(!openPopup)
    }

    useEffect(() => {
        const sendMessage = document.getElementById('sendMessage');

        sendMessage.addEventListener("click", () => {
            const smsWhatsapp = document.getElementById('smsWhatsapp').value;
            let realMessage = smsWhatsapp.replace(/ /g, "+"); 
            
            console.log(realMessage + ' :result');
            window.open('https://wa.me/573043108259?text=' + realMessage, '_blank'); 
        })
    }, [])

  return(
    <div className="container-Whatsapp">
        <div className={openPopup ? disactivedAnimate : 'float-whatsapp'} onClick={handleClick}>
            <img src={resourcesHome.iconWhatsapp} alt="" />
        </div>
        <div className={openPopup ? 'chat-whatsapp' : closedPopup}>
            <div className="closed-chat" onClick={handleClick}>
                <img src={resourcesHome.iconClose} alt="" />
            </div>
            <div className="conversation-chat"> 
                <img src={resourcesHome.iconLogo} alt="" />
                <div className="popup-text">
                    <div className="popup"></div>
                    <p>En que podemos ayudarte</p>
                </div>
            </div>
            <div className="send-message">
                <input type="text" className='field-text-message' id="smsWhatsapp" placeholder='Mensaje' />
                <button className='btn-submit' id="sendMessage"><img src={resourcesHome.iconSend} alt="" /></button>
            </div>
        </div>
    </div>
  )
}
