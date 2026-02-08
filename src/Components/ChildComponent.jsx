const ChildComponent = ({ name, count }) => {
  return (
    <>
      <p>
        Hello, {name}. Значение счётчика {count}
      </p>
    </>
  );
};

export default ChildComponent;
