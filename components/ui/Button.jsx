import Link from "next/link";
import styles from "./Button.module.css";

const VARIANT_CLASS = {
  primary: styles.primary,
  ghost: styles.ghost,
};

export default function Button({
  children,
  href,
  variant = "primary",
  icon = null,
  className = "",
}) {
  const classes = `${styles.button} ${VARIANT_CLASS[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
