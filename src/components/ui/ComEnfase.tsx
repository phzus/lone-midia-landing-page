/** Escreve `texto` com o trecho `enfase` em itálico bold (o destaque das LPs da V4). */
export function ComEnfase({
  texto,
  enfase,
  className = "text-[#9db3ff]",
}: {
  texto: string;
  enfase: string;
  className?: string;
}) {
  const i = texto.indexOf(enfase);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <span className={`enfase ${className}`}>{enfase}</span>
      {texto.slice(i + enfase.length)}
    </>
  );
}
