import img from "../img/Screenshot 2026-03-11 201043.png";

function Hero() {
    return (
        <section className="hero" id="one">
            <div className="description">

                <h1>
                    Organize Your Life,<br />
                    <span>One Task at a Time</span>
                </h1>

                <p>
                    The modern productivity workspace designed to help you stay<br />
                    focused, track your progress, and achieve your goals without <br />
                    the clutter.
                </p>

                <div className="hero-btn">
                    <button className="btn hoverr">start for free</button>
                    <button className="btn hoverr">learn more</button>
                </div>

            </div>

            <div className="image">
                <img src={img} alt="hero" />
            </div>
        </section>
    );
}

export default Hero;