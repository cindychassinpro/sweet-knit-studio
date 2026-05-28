export default function Button({ children, variant = "primary" }) {
  const base =
    "px-6 py-3 rounded-full leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300";

  const styles = {
    primary: "bg-purple-dark text-white",
    secondary: "bg-pink-lighter border border-beige-dark text-text-body rounded-lg",
  };

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}