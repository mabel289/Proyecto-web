import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import ImagenCripto from './img/cryptomonedas.png'
import Formulario from './componets/formulario'
import Resultado from './componets/Resultado'

const Contenedor = styled.div`
    max-width:900px;
    margin:0, auto;
    width:90%;
    @media (min-width: 992px){
    display:grid;
    grid-template-columns: repeat(2,1fr);
    column-gap: 2rem;
    }
    `
const Imagen = styled.img`
    max-width: 400px;
    width: 80%;
    margin: 100px auto 0 auto;
    display: block;
    `
const Heading = styled.h1`
    font-family: "lato", sans-serif;
    color: #FFF;
    text-align: center;
    font-weight: 700;
    margin-top: 80px;
    margin-bottom: 80px;
    font-size: 34px;

    &::after {
        content: '';
        width: 100px;
        height: 6px;
        background-color: #66A2FE;
        display: block;
        margin: 10px auto 0 auto;
    }
`;

function App() {

    const [moneda, setMoneda] = useState({}); // Changed initial state to an empty object
    const [resultado, setResultado] = useState({});

    useEffect(() => {
        if(Object.keys(moneda).length > 0) { // Fixed condition to check object keys
            const cotizarCripto = async () => {
                const {moneda, criptomoneda} = moneda;
                const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${criptomoneda}&tsyms=${moneda}`;
                const respuesta = await fetch(url);
                const resultado = await respuesta.json();
                
                setResultado(resultado.DISPLAY[criptomoneda][moneda]);
            };
            cotizarCripto();
        }
    }, [moneda]); // Agregar dependencia para useEffect

    return(
      <Contenedor>
        <Imagen 
        src={ImagenCripto}
        alt="Imagen Criptomoneda"
        />
        <div>
            <Heading>Cotiza Criptomonedas al Instante</Heading>
            <Formulario 
             setMoneda={setMoneda}/>
            <Resultado resultado={resultado} />
        </div>
      </Contenedor>
    );

}

export default App