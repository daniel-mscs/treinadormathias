// Letras pulsantes: cada letra pulsa (cresce, brilha e volta) um pouquinho
// depois da anterior, como uma onda correndo pela palavra.
export default function Pulsa({ texto, className = '', passo = 0.09 }) {
  return (
    <span className={`pulsa ${className}`} aria-label={texto}>
      {[...texto].map((l, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ animationDelay: `${i * passo}s` }}
        >
          {l === ' ' ? ' ' : l}
        </span>
      ))}
    </span>
  )
}
