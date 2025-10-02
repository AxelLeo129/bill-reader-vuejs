<script setup>
import { ref, watch } from 'vue'

const accepted = ref(false)
const emit = defineEmits(['accept-changed'])

watch(accepted, (newVal) => {
  emit('accept-changed', newVal)
})
</script>
<template>
    <div class="">
        <div class="titles top sticky ">
        <h1>Términos y Condiciones</h1>
        <h2 style="white-space: no-wrap;">“CERVEZA MONTECARLO TE LLEVA A MONTE CARLO, MÓNACO”</h2>
    </div>
    <div class="align">
        <p><strong>1. PERIODO DE LA PROMOCIÓN:</strong> del 1 junio 2025 al 31 agosto 2025</p>
        <p><strong>2. LUGAR DE LA PROMOCIÓN:</strong> República de Guatemala.</p>
        <p><strong>3. PRODUCTOS O MARCAS PARTICIPANTES:</strong> Cerveza Montecarlo Sixpack</p>

        <h3>4. MECÁNICA, BASES Y CONDICIONES:</h3>
        <ol class="list-ol mx-5">
            <li>Las personas que deseen participar en esta promoción deben de adquirir Cerveza Montecarlo Sixpack La Torre,
                Walmart y Super24.</li>
            <li>Escanear el código QR que se encuentra en los empaques de Montecarlo o ingresar Al sitio web <a href="http://www.montecarlo.com.gt/tellevaamonaco" target="_blank">www.montecarlo.com.gt/tellevaamonaco</a></li>
            <li>Deberán de completar el formulario de registro en donde se les pedirá:</li>
            <ul class="list-ul">
                <li>Nombre</li>
                <li>Edad</li>
                <li>Correo</li>
                <li>Número teléfono</li>
                <li>DPI</li>
                <li>Número de Visa Americana</li>
                <li>Factura de compra legible</li>
            </ul>
            <li>Al momento de enviar el formulario, se comprobará que los datos ingresados sean correctos y le llegará un
                código de verificación a su correo electrónico o WhatsApp por cada Sixpack comprado en la factura
                participante. Si ya te encuentras registrado solo debes iniciar sesión y subir tu factura para solicitar tus
                códigos de verificación.</li>
            <li>Para poder confirmar la participación deberán de ingresar el código de verificación recibido en su Whatsapp
                o correo para terminar el proceso.</li>
            <li>Deberás de ingresar todos los códigos recibidos, que son tus oportunidades de participación.</li>
            <li>Y ¡Listo! Estará participando en el sorteo de 10 viajes a Montecarlo, Mónaco, que incluye:</li>
            <table class="tabla-ajustada">
                <tbody>
                    <tr>
                        <td>Boleto redondo *</td>
                    </tr>
                    <tr>
                        <td>Traslado de llegada de Aeropuerto de Niza al Hotel</td>
                    </tr>
                    <tr>
                        <td>Cinco noches de Alojamiento</td>
                    </tr>
                    <tr>
                        <td>Alimentación indicada en Hotel.</td>
                    </tr>
                    <tr>
                        <td>viáticos por $500</td>
                    </tr>
                    <tr>
                        <td>Tour Regular o privado un día completo de Niza a Mónaco.</td>
                    </tr>
                    <tr>
                        <td>Traslado de Salida de Hotel al Aeropuerto en Niza.</td>
                    </tr>
                </tbody>
            </table>
            <li>Los consumidores pueden participar las veces que deseen, mientras más participen más posibilidades tienen de
                ganar.</li>
            <li>Por cada Sixpack comprado en una misma factura se brindará un código por Sixpack, que serán las
                oportunidades para participar.</li>
            <li>Las facturas que sean presentadas para esta promoción ya no podrán participar por segunda vez, ni para
                ninguna otra promoción.</li>
            <li>Solo se aceptan facturas emitidas del 1 de junio al 31 de agosto de 2025</li>
            <li>Pueden participar en el Concurso todos aquellos residentes de la República de Guatemala, nacidos en el país,
                sin distinción de ninguna índole, con Visa Americana vigente.</li>
            <li>Solo pueden participar personas mayores de 21 años.</li>
            <li>El día del sorteo se hará público el ganador se utilizarán sus datos personales para generar credibilidad en
                el público y participantes, por medio de redes sociales.</li>
            <li>Al participar y brindarnos sus datos, Cerveza Montecarlo y sus marcas tendrán derecho a utilizar sus correos
                y datos para fines publicitarios.</li>
            <li>No podrá participar el personal de la agencia o empresa responsable del desarrollo de la promoción,
                impulsadoras y todo personal contratado por el o la mencionada agencia/empresa para proveer cualquier
                producto o servicio relacionado con la promoción.</li>
            <li>El premio no es trasferible o negociable, y será entregado única y exclusivamente al ganador, conforme a los
                términos y condiciones fijadas en la presente promoción.</li>
            <li>No se reconocerá por ninguna razón o circunstancia gastos directos o indirectos en que incurra el
                participante favorecido en traslados para recoger el premio o para ir al aeropuerto de Guatemala.</li>
            <li>La persona ganadora deberá presentar copia de DPI, Pasaporte, Visa Americana vigente.</li>
            <li>El premio será entregado conforme las instrucciones que el personal organizador brinde a la persona
                ganadora.</li>
            <li>El ganador tendrá un máximo de seis meses para reclamar su premio a partir de la publicación de ganadores,
                después de este tiempo Distribuidora La Nueva, Sociedad Anónima se reserva del derecho de entregar algún
                premio.</li>
            <li>La participación en la presente Promoción implicará la expresa autorización de los Participantes al
                Organizador y/o a quienes éstos expresamente autoricen, para la difusión pública, transmisión,
                retransmisión, reproducción, o publicación de, fotografías, imágenes y/o datos personales de los
                Participantes en general y de los Participantes Ganadores en todos y cualquier medio de comunicación
                (visual, audio u otra incluyendo presentaciones por televisión por aire, antena, cable, satélite, radio,
                Internet, medios impresos, etc.) con cualquier finalidad durante el plazo que estime conveniente, sin que el
                participante y/o participante ganador tenga derecho al reclamo de indemnización o compensación alguna.</li>
            <li>Los Participantes y/o Ganadores garantizan que no existen terceros que tengan derechos de exclusividad sobre
                la exhibición, publicación, difusión, reproducción y/o la puesta en el comercio de su imagen y datos
                personales. En caso contrario, se comprometen a mantener indemne al Organizador, respecto de cualquier
                reclamo que por este motivo pudieran formular terceras personas.</li>
            <li>La participación en la promoción implica la total aceptación y conocimiento de estas Bases y Condiciones, y
                el reconocimiento de que las decisiones tomadas por el Organizador con relación a la misma tendrán carácter
                de definitivas e inapelables. Cuando circunstancias no imputables al Organizador y no previstas en estas
                Bases y Condiciones lo justifiquen, el Organizador podrá modificar, total o parcialmente la Promoción sin
                que ello genere derecho a compensación alguna a favor de los Participantes.</li>
            <li>El Organizador se reserva el derecho de modificar las fechas del viaje por razones de programación.</li>
            <li>El Patrocinador se reserva el derecho, en cualquier momento, para verificar los requisitos de elegibilidad
                durante y después del mismo.</li>
            <li>En caso de que la persona elegida en el sorteo no tuviera la Documentación legal vigente, perderá
                automáticamente todo derecho al premio y será designado como nuevo Ganador el primer suplente, y así
                sucesivamente según haya sido el orden de selección.</li>
            <li>Para disfrutar del premio, el Ganador deberá participar en el evento presencial, necesariamente en las
                fechas y horas indicadas por el Organizador. De no poder hacerlo deberá de comunicarlo en forma inmediata al
                Organizador para ser reemplazado por un suplente, no teniendo derecho a reclamo o compensación alguna.</li>
            <li>Los ganadores deberán participar en rondas de prensa, sesiones fotográficas, uso del uniforme oficial de la
                marca si este fuera el caso y otorgar autorización del manejo y utilización comercial de todo el material
                recopilado para la promoción de la campaña en medios de comunicación masiva durante y después de su
                participación.</li>
            <li><strong>Aceptación de las Reglas Oficiales:</strong>Cada persona que participa en la Promoción acepta
                incondicionalmente y se compromete a cumplir y respetar estas Reglas Oficiales y las decisiones del
                Patrocinador, las cuales serán definitivas y vinculantes con respecto a todos los aspectos de la Promoción.
                Para ganar un premio se requiere que el participante siga cumpliendo estas Reglas Oficiales hasta que dicho
                cumplimiento se haya completado y verificado según lo determinado exclusivamente por el Patrocinador, el
                participante es, y seguirá siendo, un participante.</li>
            <li><strong>Notificación Ganador / Verificación:</strong>Ganar un premio depende del cumplimiento de todos los
                requisitos establecidos en este documento. Los posibles ganadores están sujetos a verificación y se puede
                hacer necesario completar, firmar y devolver una Declaración Jurada de Elegibilidad / Liberación de
                Responsabilidad que sea legal, una Autorización de Publicidad, dentro de los próximos 30 días del intento de
                notificación o el ganador potencial perderá el premio. Si los documentos no son devueltos a tiempo, o si el
                premio o notificación de premio es devuelto como no entregable, o si el participante resulta no ser
                elegible, o de otro modo no cumple con estas Reglas Oficiales, el premio pasará a otro participante que
                cumpla con los requisitos. Si el Patrocinador así lo requiere, el participante puede ser obligado a
                someterse, y al participar en la Promoción se compromete a cooperar plenamente en una verificación
                confidencial de antecedentes para confirmar su elegibilidad y ayudar a garantizar que el uso de dicha
                persona en la publicidad o propaganda de la misma promoción, no traerá al Patrocinador un descrédito
                público, desprecio, escándalo o ridículo, o influiría negativamente en la Promoción o según lo determine el
                Patrocinador a su sola discreción. Si el ganador del premio hace cualquier declaración falsa en cualquier
                documento relacionado con la Promoción, el ganador será descalificado y será obligado a devolver con
                prontitud al Patrocinador a la demanda el premio(s) o, a discreción del Patrocinador, el equivalente en
                efectivo del premio (s) en función al valor aproximado del premio.</li>
            <li><strong>CONDICIONES GENERALES DEL PREMIO:</strong>Todos los detalles y otras restricciones del premio no
                establecidos en estas Reglas Oficiales serán determinados por el Patrocinador a su entera discreción. El
                premio no se puede transferir, canjear por dinero en efectivo o sustituirlo.</li>
            <li>No se pagarán intereses sobre los premios en efectivo. Los premios se entregarán únicamente a una dirección
                en el territorio indicado en la boleta de participación entregada por el ganador. Si un ganador potencial no
                pued aceptar un premio, como se ha mencionado con anterioridad, el premio s perderá en su totalidad y el
                Patrocinador podrá, a su sola discreción, otorgar e premio a un ganador alternativo. Los premios se conceden
                TAL CUAL Y SI GARANTÍA O REPRESENTACIÓN DE NINGÚN TIPO, EXPRESA O IMPLÍCIT (INCLUYENDO SIN LIMITACIÓN,
                CUALQUIER GARANTÍA D COMERCIALIZACIÓN O IDONEIDAD PARA UN PROPÓSITO PARTICULAR).</li>
            <li><strong>Condiciones generales:</strong>Como condición para participar, los participantes están de acuerdo
                que las agencias de publicidad del Patrocinador, y sus respectivas compañías matrices, subsidiarias y
                compañías afiliadas, concesionarios, proveedores de premios, publicidad y promoción, y todos los de su
                respectivos funcionarios, directores, empleados, representantes y agentes, no tendrá ningún tipo de
                responsabilidad, y se eximen por los participantes de cualquier responsabilidad por cualquier lesión,
                pérdida o daño de cualquier tipo a persona(s), incluyendo la muerte, o propiedad como resultado total o
                parcialmente, directo o indirectamente, de la aceptación, posesión, uso indebido o uso de un premio o de la
                participación en esta Promoción o cualquier actividad relacionada con la Promoción, los ganadores otorgan (y
                aceptan confirmar ese otorgamiento por escrito) el permiso al Patrocinador, ya quienes actúen bajo su
                autoridad, el derecho al uso de su nombre, fotografía, retrato, voz, información biográfica y declaraciones,
                en cualquier momento o momentos, para la publicidad, el comercio y propósitos promocionales sin compensación
                adicional, en todos los medios conocidos actualmente o descubiertos en el futuro, en todo el mundo y en
                Internet y la World Wide web, sin previo aviso, revisión o aprobación.</li>
            <li>Limitaciones de responsabilidad: El Organizador no es responsable y no asume ninguna responsabilidad por
                correo electrónico no entregado, por interrupción o indisponibilidad de satélite, red, servidor, proveedor
                de servicios Internet (ISP), sitio web, teléfono u otras conexiones, disponibilidad o accesibilidad o falta
                de comunicación, o las transmisiones de computadora, satélite, teléfono o cable, o líneas, o un fallo
                técnico, demoradas o mal dirigidas transmisiones o hardware o software o mal funcionamiento del teléfono,
                fallos o errores técnicos o dificultades, u otros errores de cualquier tipo de ordenador, sean humanos,
                mecánicos, electrónicos o de la red o de la captura incorrecta o inexacta de entrada u otra información o el
                fracaso en la captura, o la pérdida de dicha información. El Organizador, no es responsable por cualquier
                información incorrecta o inexacta, ya sea causada por usuarios del sitio Web, o por cualquier equipo o
                programación asociados con o utilizados en la presente Promoción, y no asume ninguna responsabilidad por
                cualquier error, omisión, interrupción, eliminación, defecto o el retraso en la operación o transmisión,
                falla de comunicaciones, robo o destrucción o acceso no autorizado, la alteración o la piratería del sitio
                web. El Patrocinador no es responsable de lesiones o daños al participante o a la computadora de cualquier
                otra persona relacionada con o resultante de la participación en esta Promoción o la descarga de materiales
                de copia al uso del sitio Web.</li>
            <li><strong>Descalificación:</strong>Es responsabilidad exclusiva del Participante asegurarse de que él o ella
                ha cumplido plenamente con todas las condiciones y los requisitos establecidos en estas Reglas Oficiales. Si
                un ganador potencial se encuentra para ser elegible, o si él o ella no han cumplido con estas Reglas
                Oficiales o bien renuncia a un premio por cualquier motivo antes de la adjudicación, dicho ganador potencial
                será descalificado y perderá el premio. Los comentarios realizados por cualquier individuo o cualquier
                entidad que no sea el Participante y/u originarios de cualquier otro mecanismo, incluyendo, pero no limitado
                a la promoción notificación de suscripción comercial y/o entrar en servicio, serán declaradas nulas e
                inhabilitado para esta promoción. El Patrocinador se reserva el derecho, a su única discreción, de
                descalificar a cualquier individuo que trate de alterar el proceso de inscripción o el funcionamiento de la
                Promoción o que esté actuando de manera antideportiva o perjudicial, o con la intención de amenazar, abusar
                o acosar a cualquier otra persona o interrumpir o socavar la legitimidad de la Promoción. El Patrocinador se
                reserva el derecho de reclamar daños y perjuicios de dicha persona en la máxima medida permitida por la ley.
            </li>
            <li><strong>Causas de fuerza mayor:</strong>Si, por cualquier razón la Promoción, en la opinión exclusiva del
                Patrocinador, o cualquiera otra causa que, a juicio exclusivo del Patrocinador, corrompa o afecte la
                administración, seguridad, imparcialidad, integridad o conducta apropiada de esta Promoción, el Patrocinador
                se reserva el derecho, a su sola discreción y sin previo aviso, de cancelar, terminar, modificar o suspender
                la Promoción. Si el Patrocinador se viera impedido de continuar con la promoción como se contempla aquí por
                cualquier evento fuera de su control, incluyendo pero no limitado a, incendio, inundación, epidemia natural
                o hecho por el hombre de la salud o por otros medios , terremotos, explosiones, conflictos laborales o
                huelgas o enemigo público, vía satélite o fallas en el equipo, motines o disturbios civiles, amenaza o
                actividad terrorista, guerra (declarada o no) o cualquier ley del gobierno, orden o regulación, crisis de la
                salud pública, el orden de cualquier tribunal o jurisdicción, u otra causa ajena al control del patrocinador
                (cada uno, un evento de &quot;Fuerza Mayor &quot; o la presencia), a continuación, sujeto a cualquier
                aprobación gubernamental que pueda ser necesaria, el Patrocinador tendrá el derecho de modificar, suspender
                o terminar la promoción. Si la promoción se termina, en su totalidad o en parte, antes de la fecha de
                finalización designada,</li>
            <li><strong>Invalidez:</strong>Estas Reglas Oficiales no podrán ser modificadas o enmendadas de ninguna manera,
                salvo en un documento escrito emitido de conformidad con la ley por un representante debidamente autorizado
                del Patrocinador. La invalidez o inaplicabilidad de cualquier disposición de estas Reglas Oficiales no
                afectará la validez o exigibilidad de cualquier otra disposición. En el caso de que cualquier cláusula sea
                considerada inválida o inaplicable o ilegal, las presentes Reglas permanecerán vigentes y se interpretarán
                de acuerdo con sus términos como si la disposición inválida o ilegal no estuviera incluida en el presente
                documento. En el caso de que exista una discrepancia o inconsistencia entre las divulgaciones u otras
                declaraciones contenidas en cualquier material de promoción y los términos y condiciones de estas Reglas
                Oficiales, estas Reglas Oficiales prevalecerán, regirán como control.</li>
            <li><strong>Privacidad:</strong>La información recopilada en conexión con esta Promoción puede ser compartida
                con socios promocionales del Patrocinador en la medida necesaria para cumplir con los premios.</li>
            <li><strong>Legislación aplicable:</strong>Al participar, el Participante acepta que todos los asuntos y
                cuestiones relacionados con la construcción, validez, interpretación y cumplimiento de estas Reglas
                Oficiales, los derechos y obligaciones del Participante, o los derechos y obligaciones del Patrocinador en
                relación con la Promoción, se regirán por e interpretados de acuerdo con, las leyes de la República de
                Guatemala.</li>
        </ol>
        <div class="flex items-center justify-center mt-4 text-white">
            <input v-model="accepted" id="acceptTerms" type="checkbox" class="mr-2 w-4 h-4 accent-[--verde-700]" />
            <label for="acceptTerms">
                Acepto los <a href="https://monte-carlo-bills.s3.us-east-2.amazonaws.com/assets/T%C3%A9rminos+y+Condiciones+-+Promoci%C3%B3n+Cerveza+Monte+Carlo++2025.pdf" target="_blank" class="underline text-blue-400 hover:text-blue-300">términos y condiciones</a>
            </label>
        </div>
    </div>
    </div>
</template>
<style scoped>
    .sticky {
        padding: 5rem;
        background-color: black;
        position: sticky;
    }

    .top {
        top: 0;
    }

    .tabla-ajustada {
        display: inline-table;
        border-collapse: collapse;
        font-weight: bold;
    }

    .tabla-ajustada td {
        border: 1px solid white;
        padding: 8px;
    }

    .titles {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    p, h1, h2, strong, li, table {
        color: white;
    }

    .list-ul {
        list-style-type: disc;
    }

    .list-ol {
        list-style-type: upper-roman;
        padding-left: 1.5rem;
    }

    .align {
        text-align: justify;
        margin: 1.5rem 1rem 0 1rem;
        height: 60vh;
        overflow-y: auto;
    }
</style>