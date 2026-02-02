import React from 'react'
import CartWidget from '../CartWidget/CartWidget'
import "./NavBar.css"

const NavBar = () => {
  return (
    <header>
        <h1>Tienda Computacion</h1>

        <nav>
            <ul>
                <li>Componentes</li>
                <li>Perifericos</li>
                <li>Notebooks</li>
            </ul>
        </nav>

        <CartWidget/>
    </header>
  )
}

export default NavBar