import { useState } from "react"

function Form(){

    function cadastraUsuario(e){
        e.preventDefault()
        console.log(name)
        console.log(`usuario ${name} foi cadastrado com a senha ${password}`)
        console.log("Cadastrou o usuario")
    }

    const[name, setName] = useState()
    const[password, setPassword] = useState()


    return (
        <div>
            <h1>Meu cadastro</h1>
            <form onSubmit={cadastraUsuario}>
                <div>
                    <label htmlFor="name">Nome:</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        placeholder="Digite seu nome"
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="password">Senha:</label>
                    <input 
                        type="password" 
                        placeholder="Digite sua senha"
                        onChange={(e) => setPassword(e.target.value)}
                    ></input>
                </div>
                <div>
                    <input type="submit" value="cadastrar"></input>
                </div>
            </form>
        </div>
    )
}

export default Form