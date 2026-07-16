import styles from "./personalLinks.module.css";

function PersonalLinks() {
  return (
    <div className={styles.container}>
      <a
        target="_blank"
        href="https://github.com/kolby-k/galton-board"
        title="Github Project"
      >
        Github
      </a>
      <a target="_blank" href="https://kolbyk.ca" title="My Website">
        My Site
      </a>
    </div>
  );
}

export default PersonalLinks;
