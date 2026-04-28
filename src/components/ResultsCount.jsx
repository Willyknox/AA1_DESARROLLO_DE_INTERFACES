export default function ResultsCount({ count }) {
  return (
    <div className="mb-3 text-muted small fw-bold">
      {count} {count === 1 ? 'bicicleta encontrada' : 'bicicletas encontradas'}
    </div>
  );
}
