import styles from "./App.module.css";
import Accordion from "./components/Accordion";
import image from "./assets/images.jpeg";

function App() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.image}>
          <img src={image} alt="FAQ" />
        </div>

        <div className={styles.content}>
          <h1>FAQ</h1>

          <Accordion />
        </div>
      </div>
    </div>
  );
}

export default App;