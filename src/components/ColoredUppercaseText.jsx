function ColoredUppercaseText({ text, color='green' }) {
  const uppercaseText = text.toUpperCase();
  const textStyle = {
    color: color,
    fontWeight: 'bold',
  };

  return (
    <p style={textStyle}>
      {uppercaseText}
    </p>
  );
}

export default ColoredUppercaseText;