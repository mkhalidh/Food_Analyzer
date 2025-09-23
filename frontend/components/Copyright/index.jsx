import styles from "./Copyright.module.css";

const Copyright = () => {
  const currentYear = new Date().getFullYear();
  
  return ( 
    <footer className={styles.container}>
      <p className={styles.attribution}>
        Created by <a href="https://github.com/mkhalidh" target="_blank" rel="noopener noreferrer">Khalid Hussain</a>
      </p>
      <div className={styles.designAttribution}>
        © {currentYear} Khalid Hussain. All Rights Reserved.
      </div>
    </footer>
  );
}
 
export default Copyright;