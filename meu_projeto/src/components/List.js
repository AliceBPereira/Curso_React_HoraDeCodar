import Item from "./Item"

function List(){
    return(
        <>
            <h1>Minha lista</h1>
            <ul>
                <Item marca="Ferrari" ano_lancamento={1981}/>
                <li>item 1</li>
                <li>item 2</li>
            </ul>
        </>
    )
}

export default List