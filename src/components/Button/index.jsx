import './style.css'

function Button({ label }) {

  const handleClick = () => {
    const message = `A label desse botão é ${label}`;
    alert(message);
  };
  return (
    <button onClick={handleClick}>
      {label}
    </button>
  );
}

export default Button;