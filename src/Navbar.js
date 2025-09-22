import React from 'react'

function Navbar() {
    return (
        <nav className='navbar'>
            <h1>React Project</h1>
            <ul>
                <li>Components</li>
                <li>JSX</li>

            </ul>
            <div>
                <button>Sign Up</button>
                <button>Login</button>
            </div>

        </nav>
    )
}

export default Navbar
