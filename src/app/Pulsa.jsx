import { Fragment } from 'react'

// Letras pulsantes: cada letra pulsa (cresce, brilha e volta) um pouquinho
// depois da anterior, como uma onda correndo pela palavra. As letras ficam
// agrupadas por palavra: a linha só quebra entre palavras (nunca "ZIE/GLER").
export default function Pulsa({ texto, className = '', passo = 0.09 }) {
  let i = 0
  const palavras = texto.split(' ')
  return (
    <span className={`pulsa ${className}`} aria-label={texto}>
      {palavras.map((p, pi) => (
        <Fragment key={pi}>
          {pi > 0 && ' '}
          <span className="pulsa__p" aria-hidden="true">
            {[...p].map((l) => (
              <span key={i} style={{ animationDelay: `${i++ * passo}s` }}>
                {l}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  )
}
