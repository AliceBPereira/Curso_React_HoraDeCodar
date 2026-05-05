import { Link } from 'react-router-dom';
import styles from './LinkButton.module.css';
import { FaPlus } from 'react-icons/fa'; 

function LinkButton({ to, text }) {
  
  const renderIcon = () => {
    if (text.toLowerCase().includes('criar')) {
      return <FaPlus />;
    }
    return null;
  };

  return (
    <Link className={styles.btn} to={to}>
      <span className={styles.btn_icon}>{renderIcon()}</span>
      <span className={styles.btn_text}>{text}</span>
    </Link>
  );
}

export default LinkButton;