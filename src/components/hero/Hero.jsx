import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-main">

      <div className="hero-main-image">
        <img src="/blursth.png" alt="car" />
      </div>

      <div className="hero-main-items">

        <div className="hero-main-item">
          <span>1</span>
          <div className="hero-main-text">
            <h3>Erat at semper </h3>
            <p>
              Nam amet fermentum est enim at sit ullamcorper.
              Sit elementum rhoncus nullam feugiat.
            </p>
          </div>
        </div>

        <div className="hero-main-item">
          <span>2</span>
          <div className="hero-main-text">
            <h3>Urna nec vivamus risus duis arcu </h3>
            <p>
              Aliquam adipiscing velit semper morbi.
              Purus non eu cursus porttitor tristique.
            </p>
          </div>
        </div>

        <div className="hero-main-item">
          <span>3</span>
          <div className="hero-main-text">
            <h3>Lobortis euismod imperdiet tempus </h3>
            <p>
            Viverra scelerisque mauris et nullam molestie et. Augue adipiscing praesent nisl cras nunc luctus viverra nisi
            </p>
          </div>
        </div>

        <div className="hero-main-item">
          <span>4</span>
          <div className="hero-main-text">
            <h3>Cras nulla aliquet nam eleifend amet et</h3>
            <p>
              Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper sed integer. Quisque eleifend tincidunt vulputate libero 
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;