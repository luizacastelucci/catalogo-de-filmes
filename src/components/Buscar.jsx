import React from "react"
 
const Buscar = ({termoBusca, setTermoBusca}) => {
    return(
        <div className="search">
            <img src="busca.svg" alt="buscar" />
            <input
                type="text"
                placeholder="Busque em milhares de filmes"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
            />
        </div>
    )
}
 
export default Buscar //arquivo deve ter o mesmo nome da função, assim como a exportação. Exportar uma única função de um módulo.
// caso haja mais funções é feita a 'exportação nomeada'.
 
// divs, paragrafos, etc. são elementos JSX