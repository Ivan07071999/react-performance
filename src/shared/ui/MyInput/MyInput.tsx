import { ClassAttributes, InputHTMLAttributes } from "react";
import { JSX } from "react/jsx-runtime";
import styles from './MyInput.module.css';

const MyInput = (
  props: JSX.IntrinsicAttributes &
   ClassAttributes<HTMLInputElement> &
    InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input className={styles.myInput} {...props}/>
  );
};

export default MyInput;
