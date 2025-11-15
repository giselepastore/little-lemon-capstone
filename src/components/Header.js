import React from 'react';

const Header = () => {
    return (
        <header>
            <h1>Little Lemon</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/menu">Menu</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;