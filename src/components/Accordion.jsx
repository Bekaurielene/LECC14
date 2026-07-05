import { useState } from "react";
import styles from "./Accordion.module.css";
import data from "../data";

function Accordion() {
  const [openId, setOpenId] = useState(null);

  function toggle(id) {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  }

  return (
    <div className={styles.accordion}>
      {data.map((item) => (
        <div key={item.id} className={styles.item}>
          <div
            className={styles.question}
            onClick={() => toggle(item.id)}
          >
            <h3
              className={
                openId === item.id ? styles.activeTitle : ""
              }
            >
              {item.question}
            </h3>

            <span className={styles.icon}>
              {openId === item.id ? "-" : "+"}
            </span>
          </div>

          {openId === item.id && (
            <p className={styles.answer}>
              {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion;