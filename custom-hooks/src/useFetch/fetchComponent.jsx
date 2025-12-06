import useFetch from "./useFetch";

function FetchComponent() {
  const { data } = useFetch();

  return (
    <>
      <h1>UseFetch Data Example</h1>

      {data ? (
        data.map((item) => (
          <div key={item.id}>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
}

export default FetchComponent;
