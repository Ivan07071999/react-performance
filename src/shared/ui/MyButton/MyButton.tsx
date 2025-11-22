import React from 'react';
import styles from './Mybutton.module.css';

const MyButton = (
  {children, ...props}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button className={styles.myButton} {...props}>
      {children}
    </button>
  );
};

export default MyButton;
