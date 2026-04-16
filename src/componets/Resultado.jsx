const Resultado = ({ resultado }) => {
    
    const { PRICE, HIGHDAY, LOWDAY, CHANGEPCT24HOUR, LASTUPDATE } = resultado;

    return ( 
       <div>
        <p className="precio">El precio es: <span>{PRICE}</span></p>
        <p>Precio más alto del día: <span>{HIGHDAY}</span></p>
        <p>Precio más bajo del día: <span>{LOWDAY}</span></p>
        <p>Variación últimas 24 horas: <span>{CHANGEPCT24HOUR}%</span></p>
        <p>Última actualización: <span>{LASTUPDATE}</span></p>     
       </div>
        
     );
}
 
export default Resultado;