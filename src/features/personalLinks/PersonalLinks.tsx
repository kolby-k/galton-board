import styles from "./personalLinks.module.css";

function PersonalLinks() {
  return (
    <div className={styles.container}>
      <a>Github</a>
      <a target="_blank" href="https://kolbyk.ca">
        More
      </a>
    </div>
  );
}

export default PersonalLinks;
