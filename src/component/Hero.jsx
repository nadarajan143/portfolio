
import './Header.css'
function Hero() {
    return (
        <div>
            <div className="container1">
                <div className="hero">
                    <h1>Nadarajan.R</h1>
                    <h2>Im a Frontend Developer</h2>
                    <p>Future-Ready Full Stack Developer | Building Ideas into Code</p>
                    <p>
                        Passionate about building responsive, user-friendly websites using
                        React, JavaScript and modern web tools.
                    </p>

                    <button className='btn'>Download</button>
                </div>
                <div className="hero-img">
                    <img src="../public/me.png" alt="" height={250} width={230} />
                </div>
            </div>

        </div>
    )
}
export default Hero;