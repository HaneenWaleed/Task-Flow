function Footer() {
    return (
        <>
            <section id="three" className="footer">
                <div className="TaskFlow">
                    <div className="left">
                        <div className="logo">
                        <div className="icon btn hoverr">
                            <i className="fa-solid fa-layer-group"></i>
                        </div>
                        <h3>TaskFlow</h3>
                        </div>
                        <p>Organize your life, one task at a time. The <br/>minimalist productivity workspace for <br/>individuals and teams.</p>
                        <div className="contact-icons">
                            <div className="hoverr"><i className="fa-brands fa-twitter"></i></div>
                            <div className="hoverr"><i className="fa-brands fa-linkedin-in"></i></div>
                            <div className="hoverr"><i className="fa-brands fa-github"></i></div>
                        </div>
                    </div>
                    
                    <div className="product"> 
                        <h4>product</h4>
                        <ul>
                            <li>features</li>
                            <li>pricing</li>
                            <li>integrations</li>
                            <li>changelog</li>
                        </ul>
                    </div>
                    <div className="contact">
                        <h4>contact</h4>
                        <ul>
                            <li>hello@taskflow.app</li>
                            <li>Support Center</li>
                            <li>Twitter @TaskFlowApp</li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>© 2025 TaskFlow. All rights reserved</p>
                    <ul>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>
            </section>
        </>
    );
}

export default Footer;