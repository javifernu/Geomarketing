import { Encabezado } from "@/components/Encabezado";
import { ComoTrabajo, Contacto, Inicio, Pie, Presentacion, Problema, Servicios, SobreMi } from "@/components/Secciones";

export default function Pagina() {
  return (
    <>
      <Encabezado />
      <main id="contenido">
        <Inicio />
        <Problema />
        <Servicios />
        <ComoTrabajo />
        <SobreMi />
        <Presentacion />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}
