const Button = ({ children, onClick, className = "", type = "button" }) => (
  <button 
    type={type}
    onClick={onClick}
    className={`px-4 py-2 rounded bg-blue-800 text-white hover:bg-blue-900 transition ${className}`}
  >
    {children}
  </button>
);
export default Button;