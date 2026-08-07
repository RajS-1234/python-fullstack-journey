function Footer() {
  return (
    <footer
      style={{
        marginTop: "30px",
        padding: "20px",
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        borderTop: "1px solid #ccc",
      }}
    >
      <h3>Footer Component</h3>

      <p>
        This project demonstrates how React components work together.
        The <strong>Body</strong> component manages the counter state,
        the <strong>Display</strong> component shows the current value,
        and the <strong>Counter</strong> component updates the value.
      </p>

      <p>
        In the next step, you'll learn the <strong>React Context API</strong>,
        which lets multiple components share the same state without passing
        props from one component to another.
      </p>

      <p>&copy; 2026 React Learning Project</p>
    </footer>
  );
}

export default Footer;