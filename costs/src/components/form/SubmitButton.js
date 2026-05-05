import styles from "./SubmitButton.module.css";
import { FaPlus } from "react-icons/fa"; 

function SubmitButton({ text }) {

  const renderIcon = () => {
    let icon = null;
    if (text.toLowerCase().includes('criar') || text.toLowerCase().includes('concluir') || text.toLowerCase().includes('adicionar')  ) {
      return <FaPlus />;
    }
    return null; 
  };
  return (
    <div className={styles.btn_container}>
      <button className={styles.btn}>
        <span className={styles.btn_icon}>{renderIcon()}</span>
        <span className={styles.btn_text}>{text}</span>
      </button>
    </div>
  );
}

export default SubmitButton;
