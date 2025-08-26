import Axios from 'axios';
import { useState, useEffect } from 'react';
import '../../../assets/administration/panelprincipal.css'

export function PanelAdmin() {
    const [file, setFile] = useState("")

  const handleFileChange = (event) => {
    setFile(event.target.files[0]); // Captura el archivo seleccionado
  };

  const envFile = async (event) => {
    event.preventDefault(); // Evita recargar la página

    if (!file) {
      alert("Selecciona un archivo primero");
      return;
    }

    const formData = new FormData();
    formData.append('photos', file); // 'photos' debe coincidir con el nombre esperado en backend

    
    

    try {
      const response = await Axios.post("https://jemstylesback-production.up.railway.app/images/single", formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      handleSubmitProducts()
      console.log("Transacción exitosa", response.data);
    } catch (error) {
      console.error("Error al subir archivo:", error);
    }
  };

  const handleSubmitProducts = () => {
    Axios.post('https://jemstylesback-production.up.railway.app/insertProductAdmin')
    .then((res)=>{
        console.log('todo oka: '+res.data)
    })
  }

  useEffect(() =>{
    window.scrollTo(0, 0);
  },[])

  return (
    <div className='panel-principal'>
      <h2>Panel Administration</h2>

      <form onSubmit={envFile}>
        <input type="file" name="photos" onChange={handleFileChange} />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}

