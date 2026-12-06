export default function RequestError({ error, onRetry }) {
    const message = error.status === 404 
    ? "Книга не найдена" 
    : "Не удалось загрузить данные";

    return (
    <section role="alert" style={{ padding: "20px", border: "1px solid red" }}>
        <p>{message}</p>
        <button onClick={onRetry}>Повторить</button>
    </section>
    );
}