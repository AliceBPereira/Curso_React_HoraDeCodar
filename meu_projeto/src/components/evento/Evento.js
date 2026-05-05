import Button from './Button'

function Evento(){

    function meuEvento(){
        console.log(`Fui ativado`)
    }

    function segundoEvento(){
        console.log('ATivando o segundo evento')
    }
     

    return(
        <div>
            <p>Clique para disparar um evento</p>
            <Button event={meuEvento} text="Primeiro Evento"/>
            <Button event={segundoEvento} text="Segundo Evento"/>

            <button onClick={meuEvento}>ativar</button>
        </div>
    )
}

export default Evento