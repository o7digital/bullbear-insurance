import { quote } from './portfolio';

// Separate the product a visitor is reading about from the choices supported by the quote forms.
export const guides = {
  'cuidado-de-personas': {
    href: quote('personal'),
    choices: [
      { href: quote('personal', 'medical'), description: 'Red hospitalaria, cirugía, medicamentos y gastos a tu cargo.' },
      { href: quote('personal', 'life'), description: 'Apoyo económico para los beneficiarios en caso de fallecimiento.' },
      { href: quote('personal', 'accident'), description: 'Atención de lesiones, como fracturas, y actividades incluidas en el plan.' },
    ],
    detail: 'Para un plan de grupo, distingue los gastos por enfermedad, el apoyo a la familia en caso de fallecimiento y la atención de lesiones por accidente.',
    prepare: 'Indica si buscas un plan personal o colectivo y para cuántas personas. No compartas datos médicos.',
  },
  danos: {
    href: quote('business'),
    choices: [
      { href: quote('business', 'corporate'), description: 'Inmuebles, inventarios y continuidad de las operaciones en distintas sedes.' },
      { href: quote('business', 'infrastructure'), description: 'Instalaciones y equipos necesarios para mantener los servicios en funcionamiento.' },
      { href: quote('business', 'manufacturing'), description: 'Averías de maquinaria, robo y costos de reposición de equipos.' },
      { href: quote('business', 'hospitality'), description: 'Habitaciones, áreas comunes y riesgos durante la estancia de huéspedes.' },
      { href: quote('business', 'construction'), description: 'Materiales, maquinaria y daños a terceros durante las etapas de obra.' },
      { href: quote('business', 'aviation'), description: 'Daños a la aeronave y responsabilidad ante pasajeros y terceros.' },
      { href: quote('business', 'sme'), description: 'Local, mercancías, cristales, dinero y equipo electrónico.' },
      { href: quote('business', 'marine'), description: 'Casco, tripulación y responsabilidad en embarcaciones de recreo.' },
      { href: quote('business', 'logistics'), description: 'Robo o daños a la mercancía en tránsito y durante la carga y descarga.' },
    ],
    detail: 'Un hotel depende de sus instalaciones y una fábrica, de su maquinaria. Identifica qué daños podrían detener tu operación y pregunta por los gastos durante una interrupción.',
    prepare: 'Describe tu actividad, el número de ubicaciones y los bienes esenciales para operar.',
  },
  automoviles: {
    href: quote('auto'),
    detail: 'El uso particular, el transporte de pasajeros y el trabajo en plataformas requieren una revisión distinta. En vehículos clásicos, importados o blindados, consulta los requisitos de aceptación.',
    prepare: 'Ten a mano la marca, el modelo, el año y el uso habitual del vehículo para la llamada.',
  },
  'lineas-financieras': {
    href: quote('financial'),
    choices: [
      { href: quote('financial', 'cyber'), description: 'Filtraciones de datos, extorsión digital e interrupción de sistemas.' },
      { href: quote('financial', 'private-equity'), description: 'Gestión de fondos, obligaciones fiduciarias y operaciones de salida.' },
      { href: quote('financial', 'directors'), description: 'Reclamaciones por decisiones tomadas en el ejercicio del cargo.' },
      { href: quote('financial', 'crime'), description: 'Pérdidas económicas por actos deshonestos dentro de la organización.' },
      { href: quote('financial', 'professional-liability'), description: 'Reclamaciones de clientes por errores u omisiones al prestar un servicio.' },
    ],
    detail: 'Una filtración de datos puede detener las ventas. Una decisión del consejo puede generar una reclamación contra sus integrantes. Revisa por separado los gastos de respuesta, defensa y recuperación.',
    prepare: 'Indica el giro de la empresa y el riesgo que te preocupa. Evita compartir información confidencial.',
  },
  'protector-de-capital-privado': {
    href: quote('financial', 'private-equity'),
    detail: 'Distingue las responsabilidades del fondo, la administradora y los consejeros de las empresas del portafolio. Consulta quién figura como asegurado y desde qué fecha se consideran los actos de gestión.',
    prepare: 'Resume la estrategia del fondo y las funciones que desempeña el equipo en las empresas participadas.',
  },
  'obra-civil': {
    href: quote('business', 'construction'),
    detail: 'Desde el traslado de materiales hasta la entrega de la obra, cada etapa tiene riesgos distintos. Aclara qué le corresponde asegurar al propietario y qué le corresponde al contratista.',
    prepare: 'Indica el tipo de obra, la etapa actual y las fechas previstas de inicio y entrega.',
  },
  'transporte-de-mercancias': {
    href: quote('business', 'logistics'),
    detail: 'Sigue el recorrido de la carga desde el almacén de origen hasta la entrega. Pregunta qué ocurre durante las maniobras, las escalas y los cambios de transportista.',
    prepare: 'Describe la mercancía, las rutas, los medios de transporte y la frecuencia de los envíos.',
  },
  'flotillas-vehiculares': {
    href: quote('auto'),
    detail: 'Separa los vehículos de reparto, los de uso ejecutivo y los de carga. Compara el deducible por unidad y revisa la responsabilidad por daños ocasionados por la carga.',
    prepare: 'Prepara un recuento de las unidades por tipo, año y uso para comentarlo con el asesor.',
  },
  'paquetes-empresariales-y-pymes': {
    href: quote('business', 'sme'),
    detail: 'Si una fuga de agua dañara tu local, ¿qué tendrías que reponer para volver a abrir? Revisa por separado el inmueble, el inventario, los equipos y la pérdida de ingresos.',
    prepare: 'Describe tu negocio, el tipo de local y los equipos o mercancías que quieres proteger.',
  },
  'beneficios-para-empleados': {
    href: quote('general', 'business'),
    detail: 'Un plan colectivo puede combinar vida, salud y accidentes. Compara quiénes pueden incorporarse, si se admiten familiares y cómo se gestionan las altas y bajas.',
    prepare: 'Indica cuántas personas integran el grupo y qué prestaciones deseas revisar.',
  },
  'seguro-de-vida': {
    href: quote('personal', 'life'),
    detail: 'Piensa en los gastos que tu familia tendría que seguir pagando si faltaras. Distingue la protección por fallecimiento de las opciones de ahorro o retiro y compara la duración de cada plan.',
    prepare: 'Comenta a quién quieres proteger y durante cuánto tiempo. No envíes nombres de beneficiarios ni datos bancarios.',
  },
  'seguro-de-hogar': {
    href: quote('general', 'personal'),
    detail: 'Si rentas, quizá te interese proteger tus muebles y aparatos. Si eres propietario, revisa también la estructura. Pregunta cómo se valúan los daños y qué límites aplican a objetos de valor.',
    prepare: 'Indica si la vivienda es propia o rentada y si deseas proteger el inmueble, el contenido o ambos.',
  },
  'seguro-medico': {
    href: quote('personal', 'medical'),
    detail: 'Compara la red de hospitales, el deducible y el coaseguro. Pregunta cuánto pagarías en una hospitalización y qué periodos de espera o exclusiones contempla cada opción.',
    prepare: 'Indica en qué ciudad buscas atención y si necesitas cobertura individual o familiar. Omite diagnósticos y expedientes.',
  },
  'car-insurance': {
    href: quote('auto'),
    detail: 'Distingue los daños que podrías causar a terceros de los daños a tu propio vehículo. Compara los deducibles por robo y colisión y los límites de asistencia en carretera.',
    prepare: 'Ten a mano la marca, el modelo, el año y el uso habitual del vehículo para la llamada.',
  },
  'responsabilidad-civil-2': {
    href: quote('financial', 'professional-liability'),
    detail: 'Un daño a un tercero en tus instalaciones y una reclamación por un error profesional son situaciones distintas. Describe tu actividad para revisar qué tipo de responsabilidad corresponde.',
    prepare: 'Explica qué servicios prestas y qué compromisos de responsabilidad te piden tus clientes.',
  },
  'aeronaves-embarcaciones-o-drones-2': {
    href: quote('general', 'business'),
    detail: 'El uso recreativo y la actividad comercial plantean riesgos distintos. Consulta las zonas de operación, los daños al equipo y la responsabilidad frente a terceros.',
    prepare: 'Indica el tipo de equipo, su uso y la zona donde opera.',
  },
  'equipo-de-contratistas': {
    href: quote('business', 'construction'),
    detail: 'Revisa cómo se trata la maquinaria propia y la arrendada durante el montaje, el trabajo en obra y el traslado entre proyectos.',
    prepare: 'Describe las máquinas, su antigüedad y si se utilizan en una sola obra o en varias.',
  },
};
