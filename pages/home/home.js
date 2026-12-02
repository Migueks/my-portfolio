import "./home.css";
import { cleanPage } from "../../utils/cleanPage";

export const Home = () => {
  const main = document.querySelector("main");
  cleanPage(main);

  main.innerHTML = `
    <section class="home">
      <p>Hola, soy:</p>

      <h1>Miguel López-Herrero</h1>

      <h2>Junior Cybersecurity Analyst | Full Stack Developer</h2>

      <p class="home-description">
        Vivo en Málaga, España. Me apasiona la tecnología, entender cómo
        funciona y descubrir cómo hacerla más segura. Con una base en
        desarrollo de software y actualmente especializándome en
        ciberseguridad, combino programación, pensamiento analítico y
        seguridad informática para afrontar nuevos desafíos. Mi objetivo
        es seguir aprendiendo, crecer profesionalmente y contribuir a
        la construcción de entornos digitales más seguros.
      </p>

      <a href="mailto:lhlmiguel@gmail.com">Contáctame →</a>
    </section>`;
};
