import useToggle from "./useToggle";

function Toggle() {
  const [isVisible, toggleVisibility] = useToggle();

  return (
    <>
      <button onClick={toggleVisibility}>Toggle Content</button>

      {isVisible && <p>Hello! This content is visible.</p>}
    </>
  );
}

export default Toggle;
