import "./about.css";
import { cleanPage } from "../../utils/cleanPage";

export const About = () => {
  const main = document.querySelector("main");
  cleanPage(main);
  main.innerHTML = `
  <section class="about">
  <h1 class = "hashtag"> Sobre mí</h1>
  <div class="presentation">
    <div class="paragraph-separation">
      <p>
        Soy Miguel López-Herrero y vivo en Málaga, España. En 2023 decidí dar un giro a mi trayectoria profesional y adentrarme en el mundo de la tecnología, comenzando mi formación como desarrollador web Full Stack. Durante este camino, descubrí mi interés por la seguridad informática, lo que me llevó a orientar mi futuro profesional hacia la ciberseguridad.</br></br>
  
        Actualmente, estoy cursando una especialización en Ciberseguridad, ampliando mis conocimientos en seguridad de sistemas y redes, gestión de vulnerabilidades, análisis de riesgos y respuesta ante incidentes. Mi formación en desarrollo de software, junto con mis certificaciones oficiales de Microsoft y Linux Professional Institute, me permite abordar la seguridad desde una perspectiva técnica más amplia.</br></br>

        Me considero una persona curiosa, analítica y resolutiva, comprometida con el aprendizaje continuo. Disfruto investigando, explorando nuevas tecnologías y aplicando mis conocimientos en proyectos prácticos. Mi objetivo es seguir creciendo como profesional de la ciberseguridad, afrontar nuevos retos y contribuir a la construcción de entornos digitales más seguros.
      <p>   
    </div>
    <img src="/img/Foto-cara.jpg" alt="Foto de perfil" />
  </div>
  <div class="container-title">
    <h2 class="downBar hashtag">Lenguajes</h2>
    <p class="downBar"></p>
  </div>
  <div class="container">
  <div class="frontEnd">
    <h3>FrontEnd</h3>
    <div class="languages">
      <div class="languages-card">
        <img src="/svg/html.svg" alt="Logo HTML5" />
        <p> HTML5 </p>
      </div>
      <div class="languages-card">
        <img src="/svg/css.svg" alt="Logo CSS3" />
        <p> CSS3 </p>
      </div>
      <div class="languages-card">
        <img src="/svg/javascript.svg" alt="Logo JavaScript" />
        <p> JavaScript </p>
      </div>
      <div class="languages-card">
        <img src="/svg/react.svg" alt="Logo ReactJS" />
        <p> React </p>
      </div>
    </div>
  </div>
  <div class="frontEnd">
    <h3>BackEnd</h3>
    <div class="languages">
      <div class="languages-card">
        <img src="/svg/nodejs.svg" alt="Logo NodeJS" />
        <p> NodeJS </p>
      </div>
      <!-- <div class="languages-card">
         <img src="/svg/express.svg" alt="Logo Express" />
         <p> ExpressJS </p>
      </div> -->
      <div class="languages-card">
        <img src="/svg/mongodb.svg" alt="Logo MongoDB" />
        <p> MongoDB </p>
      </div>
      <div class="languages-card">
        <img src="/svg/mysql.svg" alt="Logo MySQL" />
        <p> MySQL </p>
      </div>
    </div>
  </div>
  </div>
  <div class="container-title">
    <h2 class="downBar hashtag"> Educación </h2>
    <p class="downBar"></p>
  </div>
  <ul class="education">
    <li class="list-item">
      <span class="bullet"><strong> Técnico Superior en Desarrollo de Aplicaciones Web </strong> • Septiembre 2024 - Actualidad</span>
      <p class="bullet"> ThePower Academy </p>
    </li>
    <li class="list-item">
      <span class="bullet"><strong> Máster Full Stack Web </strong> • Junio 2024 - Actualidad</span>
      <p class="bullet"> ThePower Academy </p>
    </li>
    <li class="list-item">
      <span class="bullet"><strong> Desarrollo Aplicaciones con tecnología Web </strong> • Abril 2024 - Junio 2024</span>
      <p class="bullet"> Academia Integral </p>
    </li>
    <li class="list-item">
      <span class="bullet"><strong>Full Stack Web Developer Bootcamp </strong> • Septiembre 2023 - Abril 2024</span>
      <p class="bullet"> Codespace Academy </p>
    </li>
  </ul>
  <div class="container-title">
  <h2 class="downBar hashtag">Certificaciones</h2>
  <p class="downBar"></p>
</div>

<section class="certifications">

  <article class="certification-card">
    <span class="certification-issuer">Microsoft</span>
    <h3>Azure Fundamentals</h3>
    <p>Microsoft Certified · AZ-900</p>
    <span class="certification-year">2026</span>
  </article>

  <article class="certification-card">
    <span class="certification-issuer">Linux Professional Institute</span>
    <h3>Linux Essentials</h3>
    <p>LPI · 010-160</p>
    <span class="certification-year">2025</span>
  </article>

  <article class="certification-card">
    <span class="certification-issuer">Linux Professional Institute</span>
    <h3>Web Development Essentials</h3>
    <p>LPI · 030-100</p>
    <span class="certification-year">2025</span>
  </article>

</section>

    <a
      class="certifications-link"
      href="https://www.credly.com/users/miguel-lopez-herrero-lopez"
      target="_blank"
      rel="noopener noreferrer"
    >
      Ver mis credenciales en Credly →
    </a>
  <div class="container-title">
    <h2 class="downBar hashtag"> Idiomas </h2>
    <p class="downBar"></p>
  </div>
  <ul class="tongues">
    <li class="tongues-list">
      <span class="bullet-2"><strong class="tongue">Español</strong> 
      </span>
      <p>🇪🇸 (lengua materna)</p>
    </li>
    <li class="tongues-list">
      <span class="bullet-2"><strong class="tongue">Inglés</strong> 
      </span>
      <p>🇬🇧 (profesional)</p>
    </li>
  </ul>
  <div class="container-title">
    <h2 class="downBar hashtag"> Aficiones    </h2>
    <p class="downBar"></p>
  </div>
  <section class="hobbies-section">
    <p>En mi tiempo libre disfruto desarrollando proyectos personales, explorando nuevas tecnologías y poniendo en práctica mis conocimientos sobre programación y ciberseguridad.</p>
    <p>Una de mis mayores aficiones es el fitness. Desde 2020, el entrenamiento forma parte de mi rutina y me ha enseñado el valor de la disciplina, la constancia y la superación personal, valores que también aplico en mi vida profesional.</p>
    <p>También disfruto de la <strong>lectura </strong>, especialmente sobre tecnología, actualidad, finanzas y crecimiento personal. Me gusta aprender y descubrir nuevas perspectivas.</p>
    <p>Otra de mis grandes pasiones es <strong>viajar </strong>, conocer diferentes culturas y vivir nuevas experiencias. Considero que salir de mi zona de confort es una de las mejores formas de seguir creciendo.</p>
    <p>Por último, tengo un especial interés por Bitcoin y la tecnología <strong>Blockchain </strong>, su funcionamiento, su seguridad y su potencial para transformar el futuro digital.</p>
  </section>
  </section>
  `;
};
