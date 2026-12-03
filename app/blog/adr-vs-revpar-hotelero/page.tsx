import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GroupedBarChart } from "@/components/blog/Charts";
import {
  ArticleCta,
  ArticleHero,
  ArticleJsonLd,
  BigQuote,
  Callout,
  Cards,
  DataTable,
  Flow,
  Formula,
  List,
  Source,
  Stats,
} from "@/components/blog/ArticleParts";
import { OG_IMAGE } from "@/lib/seo";
import heroImg from "@/public/images/blog-revenue.jpg";

// Copy and SEO brief from the client's PDF "KIETEL_Insights_Blog_03_ADR_vs_RevPAR.pdf".
const PATH = "/blog/adr-vs-revpar-hotelero";
const TITLE = "ADR vs. RevPAR: qué son, cómo se calculan y qué nos dicen sobre tu hotel";
const DESCRIPTION =
  "Descubre las diferencias entre ADR y RevPAR, cómo calcularlos y qué indicadores debes analizar para mejorar el rendimiento de tu hotel.";
const PUBLISHED = "2026-12-03";

export const metadata: Metadata = {
  title: { absolute: "ADR vs. RevPAR: qué son y cómo calcularlos | Kietel" },
  description: DESCRIPTION,
  keywords: [
    "ADR y RevPAR hotelero",
    "qué es ADR",
    "qué es RevPAR",
    "diferencia ADR y RevPAR",
    "calcular RevPAR",
    "indicadores hoteleros",
    "KPIs Revenue Management",
    "ocupación hotelera",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    images: [OG_IMAGE],
  },
};

// RevPAR = ADR × occupancy. Shade grows with the value, like the PDF heat map.
const ADRS = [80, 90, 100, 110, 120];
const OCCS = [60, 70, 80, 90, 100];
const heat = (v: number) => (v >= 90 ? "heat-4" : v >= 75 ? "heat-3" : v >= 62 ? "heat-2" : "heat-1");

export default function AdrRevparArticle() {
  return (
    <>
      <ArticleJsonLd path={PATH} title={TITLE} description={DESCRIPTION} datePublished={PUBLISHED} image={heroImg} />
      <Header overImage />
      <main>
        <ArticleHero
          img={heroImg}
          alt="Informes con gráficos de rendimiento hotelero sobre una mesa de trabajo"
          eyebrow="Kietel Insights · Revenue metrics"
          title={TITLE}
          meta="3 de diciembre de 2026 · 10 min de lectura"
        />

        <article className="section art">
          <div className="art__body">
            <h2>¿Sabes si tu hotel está obteniendo todo el rendimiento de sus habitaciones?</h2>
            <p>
              Tu hotel puede vender a un precio medio superior al del año pasado y, sin embargo,
              generar menos ingresos. También puede alcanzar una ocupación inferior a la de sus
              competidores y obtener un mayor ingreso por habitación disponible.
            </p>
            <p>
              La diferencia está en cómo interpretamos los datos. El <strong>ADR</strong> y el{" "}
              <strong>RevPAR</strong> son dos de los indicadores más utilizados en Revenue Management
              hotelero, pero responden a preguntas distintas. Analizarlos de forma aislada puede llevar
              a decisiones equivocadas.
            </p>
            <p>
              En Kietel ayudamos a hoteles y apartamentos turísticos a transformar sus indicadores en
              decisiones de pricing, distribución y rentabilidad. En este artículo explicamos cómo
              calcular el ADR y el RevPAR, qué nos dice cada uno y cómo utilizarlos de forma conjunta.
            </p>
            <Callout>
              El ADR nos dice a qué precio medio estamos vendiendo. El RevPAR nos dice cuánto ingreso
              genera cada habitación disponible, esté vendida o no.
            </Callout>

            <h2>Tres indicadores que deben analizarse juntos</h2>
            <Cards
              items={[
                { title: "Ocupación", text: "¿Qué porcentaje del inventario disponible hemos vendido?" },
                { title: "ADR · Average Daily Rate", text: "¿Qué ingreso medio obtenemos por cada habitación vendida?" },
                { title: "RevPAR · Revenue per Available Room", text: "¿Qué ingreso de habitaciones generamos por cada habitación disponible?" },
                { title: "Rentabilidad", text: "¿Qué valor queda tras considerar costes de distribución y operación?" },
              ]}
            />
            <Flow items={["Ocupación", "Precio medio", "RevPAR", "Resultado neto"]} />
            <p>
              El objetivo no es elegir un único indicador. Es comprender qué explica la evolución del
              negocio y qué decisiones podemos tomar a partir de esa información.
            </p>

            <h2>1. ¿Qué es el ADR y cómo se calcula?</h2>
            <p>
              El <strong>ADR (Average Daily Rate)</strong> representa el ingreso medio de alojamiento
              por habitación vendida durante un periodo. Es especialmente útil para analizar la
              estrategia de precios, el posicionamiento y el valor que estamos capturando de la demanda.
            </p>
            <Formula>ADR = Ingresos por habitaciones ÷ Habitaciones vendidas</Formula>
            <p>
              Para calcularlo correctamente debemos utilizar los ingresos de alojamiento y las
              habitaciones-noches vendidas correspondientes al mismo periodo. Los ingresos de
              restauración y otros servicios no deben mezclarse con los de habitaciones. Mantén un
              criterio contable coherente para impuestos, descuentos, paquetes y ajustes.
            </p>
            <h3 className="art-h3--plain">Ejemplo: dos hoteles de 100 habitaciones durante una noche</h3>
            <DataTable
              head={["Concepto", "Hotel A", "Hotel B"]}
              rows={[
                ["Habitaciones disponibles", "100", "100"],
                ["Habitaciones vendidas", "80", "60"],
                ["Ingresos por habitaciones", "8.000 €", "7.200 €"],
                ["ADR", "100 €", "120 €"],
              ]}
              strongLast
            />
            <Stats
              items={[
                { label: "Hotel A", value: "100 €", note: "ADR" },
                { label: "Hotel B", value: "120 €", note: "ADR" },
                { label: "Diferencia", value: "+20%", note: "ADR del Hotel B" },
              ]}
            />
            <Source>Fuente: ejemplo ilustrativo propio. Importes sin impuestos.</Source>
            <p>
              El Hotel B obtiene un precio medio superior, pero vende menos habitaciones y genera 800 €
              menos de ingresos de alojamiento. Este ejemplo muestra por qué{" "}
              <strong>un ADR más alto no implica automáticamente un mejor rendimiento del inventario</strong>.
            </p>

            <h2>¿Qué puede explicar una variación del ADR?</h2>
            <List
              items={[
                "Cambios de tarifa y demanda; descuentos o promociones.",
                "Una combinación diferente de categorías de habitación y segmentos.",
                "Variaciones en la duración de estancia, condiciones de venta o mix de canales.",
              ]}
            />
            <Callout>
              Un ADR elevado puede ser positivo, pero debe interpretarse junto a la ocupación, el RevPAR
              y los costes.
            </Callout>

            <h2>2. ¿Qué es el RevPAR y cómo se calcula?</h2>
            <p>
              El <strong>RevPAR (Revenue per Available Room)</strong> mide el ingreso de alojamiento
              generado por cada habitación disponible. A diferencia del ADR, tiene en cuenta también las
              habitaciones que no hemos vendido.
            </p>
            <Formula>RevPAR = Ingresos por habitaciones ÷ Habitaciones disponibles</Formula>
            <p>
              También se puede calcular multiplicando el ADR por la ocupación, siempre que los tres
              indicadores se refieran al mismo periodo, inventario y criterio de ingresos.
            </p>
            <Formula tone="sage">RevPAR = ADR × Ocupación (en decimal)</Formula>
            <h3 className="art-h3--plain">Ejemplo: dos hoteles con estrategias diferentes</h3>
            <DataTable
              head={["Concepto", "Hotel A", "Hotel B"]}
              rows={[
                ["Habitaciones disponibles", "100", "100"],
                ["Habitaciones vendidas", "85", "78"],
                ["Ocupación", "85%", "78%"],
                ["ADR", "80 €", "105 €"],
                ["Ingresos por habitaciones", "6.800 €", "8.190 €"],
                ["RevPAR", "68 €", "81,90 €"],
              ]}
              strongLast
            />
            <Stats
              items={[
                { label: "Hotel A", value: "68 €", note: "RevPAR" },
                { label: "Hotel B", value: "81,90 €", note: "RevPAR" },
                { label: "Diferencia", value: "+20,4%", note: "RevPAR del Hotel B" },
              ]}
            />
            <Source>
              Fuente: ejemplo ilustrativo propio. Dos hoteles con 100 habitaciones disponibles durante
              una noche.
            </Source>
            <p>
              El Hotel B tiene 7 puntos porcentuales menos de ocupación, pero su mayor ADR compensa esa
              diferencia. Obtiene 13,90 € más por habitación disponible y 1.390 € más de ingresos de
              alojamiento en esa noche.
            </p>
            <Callout tone="sand">
              El RevPAR ayuda a medir el equilibrio entre precio y ocupación. No mide directamente el
              beneficio.
            </Callout>

            <h2>3. ADR vs. RevPAR: ¿cuál es la diferencia?</h2>
            <p>
              Aunque ambos indicadores expresan un importe en euros, el denominador cambia. El ADR
              considera únicamente el inventario vendido, mientras que el RevPAR incorpora todo el
              inventario disponible para la venta.
            </p>
            <DataTable
              head={["Indicador", "ADR", "RevPAR"]}
              rows={[
                ["Qué mide", "Ingreso medio por habitación vendida", "Ingreso por habitación disponible"],
                ["Denominador", "Habitaciones vendidas", "Habitaciones disponibles"],
                ["Pregunta principal", "¿A qué precio medio vendemos?", "¿Cuánto rendimiento obtiene el inventario?"],
                ["Limitación", "No muestra las habitaciones vacías", "No incorpora directamente todos los costes"],
              ]}
            />
          </div>

          <div className="art__wide">
            <GroupedBarChart
              title="Comparación de dos escenarios de rendimiento"
              caption="Fuente: ejemplo ilustrativo propio basado en la comparativa anterior."
              xKey="hotel"
              data={[
                { hotel: "Hotel A", adr: 80, revpar: 68 },
                { hotel: "Hotel B", adr: 105, revpar: 81.9 },
              ]}
              series={[
                { key: "adr", label: "ADR" },
                { key: "revpar", label: "RevPAR" },
              ]}
              yMax={120}
              yTicks={[0, 30, 60, 90, 120]}
            />
          </div>

          <div className="art__body">
            <p>
              Si la ocupación es del 100%, ADR y RevPAR coinciden. Si es inferior al 100%, el RevPAR
              será menor que el ADR en condiciones normales de ingresos positivos.
            </p>
            <p>
              Si un hotel no vende ninguna habitación, el RevPAR es cero cuando no existen otros
              ingresos de alojamiento atribuibles a ese periodo. El ADR no es calculable porque el
              denominador es cero; no conviene interpretarlo como un precio medio real de 0 €.
            </p>
            <Callout>
              No se trata de maximizar el ADR de forma aislada. Se trata de comprender cuánto ingreso
              aporta el precio en relación con la capacidad disponible.
            </Callout>

            <h2>4. Encuentra el equilibrio entre precio y ocupación</h2>
            <p>
              Subir el precio puede mejorar el ADR, pero también puede reducir el número de habitaciones
              vendidas. Bajar el precio puede estimular la ocupación, aunque no siempre genera más
              ingresos. El efecto final dependerá de la reacción de la demanda.
            </p>
            <h3 className="art-h3--plain">RevPAR según ADR y ocupación</h3>
            <figure className="art-table-wrap reveal">
              <div className="art-table-scroll">
                <table className="art-table art-table--center">
                  <thead>
                    <tr>
                      <th scope="col">Ocupación / ADR</th>
                      {ADRS.map((a) => (
                        <th key={a} scope="col">
                          {a} €
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {OCCS.map((o) => (
                      <tr key={o}>
                        <td className="heat-row">{o}%</td>
                        {ADRS.map((a) => {
                          const v = (a * o) / 100;
                          return (
                            <td key={a} className={heat(v)}>
                              {v} €
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="art-src">
                Fuente: cálculo ilustrativo propio. RevPAR = ADR × ocupación expresada en decimal.
              </figcaption>
            </figure>
            <p>
              Por ejemplo, un ADR de 100 € con una ocupación del 80% genera un RevPAR de 80 €. También
              puede alcanzarse el mismo RevPAR con 80 € de ADR y un 100% de ocupación.
            </p>
            <p>
              Sin embargo, ambos escenarios no tienen por qué generar la misma rentabilidad: alojar a
              más huéspedes puede implicar más costes de limpieza, lavandería, consumibles y servicios.
              También pueden existir diferencias en el coste de captación o en los ingresos adicionales.
            </p>
            <h3 className="art-h3--plain">¿Cuánto puedo perder de ocupación si subo el precio?</h3>
            <p>
              Para mantener un RevPAR de 80 € con un ADR de 110 €, la ocupación necesaria sería del
              72,73% (80 ÷ 110). Por debajo de ese nivel, el RevPAR sería inferior; por encima,
              superior. Este cálculo ayuda a valorar una decisión, pero no predice cómo reaccionará la
              demanda.
            </p>
            <Callout tone="sand">
              El RevPAR conecta el precio y la ocupación. La rentabilidad requiere dar un paso más y
              analizar qué costes e ingresos adicionales genera cada escenario.
            </Callout>

            <h2>5. Qué nos dicen los indicadores cuando cambian</h2>
            <p>
              Un cambio en ADR o RevPAR es una señal para investigar, no una explicación por sí mismo.
              La evolución debe interpretarse junto al contexto, el comportamiento de las reservas, la
              demanda y las decisiones aplicadas.
            </p>
            <h3 className="art-h3--plain">Tres estrategias hipotéticas para un hotel de 100 habitaciones</h3>
            <DataTable
              head={["Escenario", "Ocupación", "ADR", "RevPAR", "Ingresos"]}
              rows={[
                ["Referencia", "75%", "100 €", "75 €", "7.500 €"],
                ["Priorizar volumen", "90%", "85 €", "76,50 €", "7.650 €"],
                ["Proteger tarifa", "70%", "115 €", "80,50 €", "8.050 €"],
              ]}
              strongLast
              source="Fuente: simulación propia. Las habitaciones vendidas son hipótesis, no una previsión."
            />
            <Cards
              items={[
                { title: "ADR ↑ / RevPAR ↑", text: "El ingreso medio aumenta y el inventario rinde mejor. Revisa si la demanda y los costes respaldan el resultado." },
                { title: "ADR ↑ / RevPAR ↓", text: "La caída de ocupación puede estar superando el efecto positivo del precio. Investiga el ritmo de reservas y el posicionamiento." },
                { title: "ADR ↓ / RevPAR ↑", text: "El aumento de ocupación compensa la caída del precio medio. Comprueba costes y sostenibilidad de la estrategia." },
                { title: "ADR ↓ / RevPAR ↓", text: "El rendimiento bruto empeora. Investiga demanda, visibilidad, canales, producto y decisiones tarifarias." },
              ]}
            />
            <p>
              En la práctica, no todas las fechas requieren el mismo objetivo. Una fecha de alta demanda
              puede justificar proteger el precio, mientras que un periodo débil puede requerir acciones
              específicas para estimular reservas rentables.
            </p>
            <Callout>
              El indicador te muestra qué está ocurriendo. El análisis te ayuda a entender por qué
              ocurre y qué hacer después.
            </Callout>

            <h2>6. Analiza los indicadores por fecha, segmento y categoría</h2>
            <p>
              Un dato mensual puede ocultar diferencias importantes entre días de la semana,
              temporadas, categorías de habitación y mercados. Un ADR global elevado puede deberse
              simplemente a que hemos vendido una mayor proporción de habitaciones superiores.
            </p>
            <p>
              Antes de atribuir una mejora a una estrategia de precios, conviene comprobar si ha
              cambiado la composición de las reservas. Comparar segmentos equivalentes ayuda a
              distinguir una mejora real de tarifa de un cambio en el mix.
            </p>
            <Cards
              items={[
                { title: "Por fecha de estancia", text: "Compara días equivalentes, fines de semana, eventos, temporadas y fechas de baja demanda." },
                { title: "Por categoría", text: "Analiza si el incremento de ADR procede de cambios de tarifa o de una mayor venta de categorías superiores." },
                { title: "Por segmento", text: "Distingue ocio, empresas, grupos y otros mercados; cada uno tiene condiciones y comportamientos propios." },
                { title: "Por canal", text: "Identifica diferencias en precio, producción, comisiones, costes de captación y rentabilidad neta." },
              ]}
            />

            <h2>Evita promediar indicadores sin ponderar</h2>
            <p>
              Para calcular el ADR mensual, suma primero los ingresos de alojamiento y divide por las
              habitaciones-noches vendidas del mes. Para el RevPAR, utiliza los ingresos totales y el
              total de habitaciones-noches disponibles.
            </p>
            <DataTable
              head={["Fecha", "Vendidas / disponibles", "Ingresos", "ADR"]}
              rows={[
                ["Día 1", "20 / 100", "3.000 €", "150 €"],
                ["Día 2", "80 / 100", "8.000 €", "100 €"],
                ["Total", "100 / 200", "11.000 €", "110 €"],
              ]}
              strongLast
            />
            <p>
              La media simple de los ADR diarios sería 125 €, pero el ADR correcto de ambos días es{" "}
              <strong>110 €</strong>. El RevPAR conjunto es 55 € (11.000 € ÷ 200 habitaciones-noches
              disponibles).
            </p>
            <Callout tone="sand">
              Compara datos homogéneos y calcula los indicadores a partir de sus ingresos e inventarios
              agregados.
            </Callout>

            <h2>7. ¿Tu hotel mejora más que su competencia?</h2>
            <p>
              Comparar el ADR y el RevPAR con el año anterior o con el presupuesto permite identificar
              desviaciones internas. Pero para entender la evolución del posicionamiento también
              resulta útil comparar el rendimiento con un conjunto competitivo de establecimientos
              relevantes, cuando disponemos de datos fiables.
            </p>
            <Cards
              items={[
                { title: "ARI · Average Rate Index", text: "ADR del hotel ÷ ADR del mercado comparable × 100. Mide el posicionamiento relativo en precio medio." },
                { title: "MPI · Market Penetration Index", text: "Ocupación del hotel ÷ ocupación del mercado comparable × 100. Mide el rendimiento relativo en ocupación." },
                { title: "RGI · Revenue Generation Index", text: "RevPAR del hotel ÷ RevPAR del mercado comparable × 100. Mide el rendimiento relativo del ingreso por habitación disponible." },
                { title: "Referencia 100", text: "Un índice de 100 indica igualdad con la referencia; por encima, rendimiento superior en esa métrica; por debajo, inferior." },
              ]}
            />
            <h3 className="art-h3--plain">Ejemplo de benchmarking</h3>
            <DataTable
              head={["Indicador", "Hotel", "Compset", "Índice"]}
              rows={[
                ["ADR", "120 €", "100 €", "120,0"],
                ["Ocupación", "70%", "80%", "87,5"],
                ["RevPAR", "84 €", "80 €", "105,0"],
              ]}
              strongLast
              source="Fuente: ejemplo ilustrativo propio. Compset hipotético y datos correspondientes al mismo periodo."
            />
            <p>
              El hotel tiene un precio medio superior a su referencia, menor ocupación y un RevPAR un 5%
              mayor. Esto puede indicar que su posicionamiento de tarifa está compensando el menor
              volumen de habitaciones vendidas.
            </p>
            <Callout>
              El objetivo no es copiar el ADR de la competencia. Es entender si nuestro producto y
              nuestra estrategia están capturando el valor que corresponde al mercado.
            </Callout>

            <h2>8. Del RevPAR al ingreso neto: no todas las reservas valen lo mismo</h2>
            <p>
              El RevPAR permite analizar el rendimiento bruto de las habitaciones, pero no refleja por
              sí solo el coste que supone conseguir las reservas. Una estrategia de distribución con
              comisiones elevadas puede reducir considerablemente el valor que finalmente recibe el
              establecimiento.
            </p>
            <p>
              Para acercarnos a ese resultado podemos utilizar un{" "}
              <strong>RevPAR neto de distribución (Net RevPAR)</strong>, definiendo con claridad qué
              costes se descuentan y manteniendo el mismo criterio en todas las comparaciones.
            </p>
            <Formula>
              Net RevPAR = (Ingresos de alojamiento − costes de distribución y adquisición
              considerados) ÷ habitaciones disponibles
            </Formula>
            <h3 className="art-h3--plain">Ejemplo: dos escenarios de distribución, 100 habitaciones disponibles</h3>
            <DataTable
              head={["Concepto", "Escenario A", "Escenario B"]}
              rows={[
                ["Ocupación / ADR", "85% / 100 €", "78% / 105 €"],
                ["Ingresos de alojamiento", "8.500 €", "8.190 €"],
                ["RevPAR bruto", "85,00 €", "81,90 €"],
                ["Costes de canal y captación", "1.360 € (16%)", "655,20 € (8%)"],
                ["Ingreso neto de distribución", "7.140 €", "7.534,80 €"],
                ["Net RevPAR", "71,40 €", "75,35 €"],
              ]}
              strongLast
              source="Fuente: simulación propia; costes hipotéticos sobre ingresos. No se incluyen impuestos ni costes operativos."
            />
            <p>
              El escenario A tiene un RevPAR bruto mayor, pero el escenario B conserva más ingreso
              después de los costes de distribución considerados. No es el beneficio final del hotel:
              aún debemos analizar sus costes de operación.
            </p>
            <p>
              La venta directa, el SEO, el SEM y la optimización de la web deben evaluarse con el mismo
              criterio: cuánto cuesta obtener cada reserva y qué valor aporta. La reserva directa no es
              automáticamente la más rentable.
            </p>
            <Callout>
              No buscamos aumentar la venta directa a cualquier precio. Buscamos aumentar la venta
              directa rentable.
            </Callout>

            <h2>9. El RevPAR no es el beneficio: otros indicadores que debes conocer</h2>
            <p>
              El ADR y el RevPAR son fundamentales para medir el rendimiento comercial de las
              habitaciones. Pero un hotel puede tener ingresos relevantes de restauración, servicios
              complementarios y otros departamentos. Además, su estructura de costes puede variar
              significativamente.
            </p>
            <Cards
              items={[
                { title: "TRevPAR", text: "Total Revenue per Available Room. Ingresos operativos totales ÷ habitaciones disponibles. Amplía la visión más allá del alojamiento." },
                { title: "GOPPAR", text: "Gross Operating Profit per Available Room. Beneficio operativo bruto ÷ habitaciones disponibles. Ayuda a evaluar el rendimiento operativo." },
                { title: "Net RevPAR", text: "Ingreso de alojamiento después de los costes de distribución definidos ÷ habitaciones disponibles. Ayuda a comparar estrategias de canal." },
                { title: "Coste de adquisición", text: "Costes asociados a obtener las reservas, medidos con criterios coherentes. Ayuda a valorar si una reserva aporta suficiente ingreso neto." },
              ]}
            />
            <h3 className="art-h3--plain">Ejemplo simplificado de una noche</h3>
            <DataTable
              head={["Concepto", "Importe"]}
              rows={[
                ["Ingresos de alojamiento", "8.000 €"],
                ["Otros ingresos operativos", "2.000 €"],
                ["Ingresos operativos totales", "10.000 €"],
                ["GOP del periodo (según contabilidad)", "3.500 €"],
                ["Habitaciones disponibles", "100"],
              ]}
            />
            <Stats
              items={[
                { label: "RevPAR", value: "80 €", note: "Ingresos de alojamiento" },
                { label: "TRevPAR", value: "100 €", note: "Ingresos totales" },
                { label: "GOPPAR", value: "35 €", note: "Beneficio operativo bruto" },
              ]}
            />
            <Source>
              Fuente: ejemplo ilustrativo propio. El GOP es un supuesto del ejemplo, no el beneficio
              neto.
            </Source>
            <Callout tone="sand">
              Revenue Management mejora la calidad de las decisiones comerciales. La rentabilidad final
              debe evaluarse junto a la operación y la estructura de costes.
            </Callout>

            <h2>10. Cómo utilizar ADR y RevPAR en el día a día</h2>
            <p>
              Una estrategia profesional no consiste en consultar indicadores al final del mes.
              Necesita un sistema de seguimiento que permita detectar desviaciones, analizar sus causas
              y actuar cuando todavía existe capacidad de mejorar el resultado.
            </p>
            <Cards
              items={[
                { title: "01 · Seguimiento diario", text: "Revisar el pick-up, cancelaciones, ocupación futura, ADR reservado y disponibilidad por fecha." },
                { title: "02 · Revisión semanal", text: "Comparar la producción con la curva objetivo, forecast, histórico, segmentos y canales." },
                { title: "03 · Revisión mensual", text: "Evaluar ADR, ocupación, RevPAR e ingreso neto frente al presupuesto y al periodo comparable." },
                { title: "04 · Decisión y seguimiento", text: "Acordar cambios de pricing, condiciones o distribución, asignar responsables y medir su impacto." },
              ]}
            />

            <h2>Errores habituales al interpretar ADR y RevPAR</h2>
            <List
              items={[
                "Celebrar un aumento del ADR sin revisar la pérdida de ocupación.",
                "Intentar alcanzar una ocupación máxima a cualquier precio.",
                "Comparar periodos con distinta estacionalidad o fechas no equivalentes.",
                "Promediar indicadores diarios sin ponderar por su inventario o producción.",
                "Confundir ingresos por habitación con beneficio o rentabilidad neta.",
                "Ignorar el mix de categorías, segmentos y canales de distribución.",
              ]}
            />
            <h3 className="art-h3--plain">Las cuatro preguntas que debe responder tu reporting</h3>
            <Flow items={["¿Qué ocurre?", "¿Por qué?", "¿Qué hacemos?", "¿Qué medimos?"]} />
            <Callout>
              Un dashboard no es una estrategia. Su valor está en convertir los indicadores en
              decisiones concretas y revisar los resultados de esas decisiones.
            </Callout>

            <h2>¿Son útiles el ADR y el RevPAR para apartamentos turísticos?</h2>
            <p>
              Sí. Los mismos principios se pueden aplicar a alojamientos profesionales con inventario
              limitado y demanda variable. Para un gestor de apartamentos, el equivalente puede
              calcularse utilizando unidades-noches vendidas y disponibles, en lugar de
              habitaciones-noches.
            </p>
            <p>
              Es importante definir bien qué unidades forman parte del inventario durante el periodo,
              distinguir tipologías y mantener criterios homogéneos cuando existen bloqueos, uso propio
              o unidades fuera de explotación. Los costes de limpieza por estancia, la estancia media y
              los huecos en el calendario también influyen en la rentabilidad.
            </p>
            <Callout tone="sand">
              En apartamentos turísticos, el ingreso por unidad disponible debe complementarse con
              costes de rotación, duración de estancia y rentabilidad por unidad.
            </Callout>

            <h2>¿Cuál es el objetivo final de estos indicadores?</h2>
            <p>
              El ADR nos ayuda a comprender el precio medio que estamos obteniendo. El RevPAR muestra el
              rendimiento bruto de nuestro inventario. Ninguno debe analizarse de forma independiente, y
              ambos necesitan el contexto de la distribución y los costes.
            </p>
            <BigQuote>
              No se trata de vender más caro ni de llenar más habitaciones. Se trata de vender mejor.
            </BigQuote>

            <h2>¿Cómo puede ayudarte Kietel?</h2>
            <p>
              En Kietel Revenue Management analizamos el rendimiento de hoteles y apartamentos
              turísticos con una visión integral de pricing, demanda, distribución y venta directa.
              Identificamos qué explica la evolución de tus indicadores y qué acciones pueden mejorar el
              rendimiento comercial de tu establecimiento.
            </p>
            <p>
              Mediante <Link href="/servicios/revenue-management-360">Revenue Management 360°</Link>,{" "}
              <Link href="/servicios/revenue-management-partner">Partner</Link>,{" "}
              <Link href="/servicios/revenue-projects">Projects</Link> o{" "}
              <Link href="/servicios/revenue-audit">Revenue Audit</Link> adaptamos el nivel de
              colaboración a tu estructura, objetivos y necesidades, con metodología, indicadores y
              seguimiento definidos.
            </p>

            <ArticleCta
              title="¿Sabes qué está detrás de los resultados de tu hotel?"
              text="Analizamos tu ADR, RevPAR, ocupación, evolución de la demanda y costes de distribución para detectar oportunidades de mejora."
              cta="Solicita un análisis de rendimiento de tu establecimiento"
            />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
