function Header() {
    return (
        <>
            <header id="header">
                <div className="logo">
                    <div className="icon btn hoverr">
                        <i className="fa-solid fa-layer-group"></i>
                    </div>
                    <h3>TaskFlow</h3>
                </div>
                <div className="nav">
                    <ul>
                        <li><a href="#one">home</a></li>
                        <li><a href="#two">features</a></li>
                        <li><a href="#three">contact</a></li>
                    </ul>
                </div>
                <div className="nav-button">
                    <button className="btn hoverr">get started</button>
                </div>
                <div className="bar">
                    <i className="fa-solid fa-bars"></i>
                </div>
            </header>
        </>
    );
}

export default Header;