/** Marca: o D é um histograma cortado pelo arco da letra; a última barra é a descoberta. Desenho oficial em docs/marca. */
export const BARRAS = "M36,24.0H82V232.0H36zM98,24.0H116A104,104 0 0 1 132,25.2V230.8A104,104 0 0 1 116,232H98zM148,29.0A104,104 0 0 1 174,41.7V214.3A104,104 0 0 1 148,227.0z";
export const ULTIMA = "M190,54.9A104,104 0 0 1 220,128.0V128.0A104,104 0 0 1 190,201.1z";
export function Simbolo({ className, cor = "currentColor", ultima = "#ff2759" }: { className?: string; cor?: string; ultima?: string }) { return <svg viewBox="0 0 256 256" className={className} aria-hidden><path fill={cor} d={BARRAS} /><path fill={ultima} d={ULTIMA} /></svg>; }
