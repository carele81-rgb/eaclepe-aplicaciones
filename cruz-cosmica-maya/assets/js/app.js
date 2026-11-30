// BASE DE DATOS PROFUNDAMENTE ENRIQUECIDA DE LOS 20 NAHUALES
    const NAHUALES = [
        { 
            n: "Ajpu",
            animal: "El Cazador / El Sol",
            desc: "Representa al guerrero de luz espiritual, al Sol y al triunfo del bien sobre las adversidades terrenas. Simboliza la certeza, el liderazgo innato y la capacidad de superar las duras pruebas con maestría divina.",
            strengths: ["Liderazgo carismático e inquebrantable", "Firme determinación espiritual y física", "Gran resistencia y seguridad en sí mismo"],
            weaknesses: ["Tendencia al orgullo y la soberbia personal", "Miedo profundo al fracaso", "Exigencia extrema consigo mismo y los demás"],
            advice: "Brilla para iluminar a otros en humildad; tu luz es un regalo divino para compartir, no para deslumbrar."
        },
        { 
            n: "Imox",
            animal: "El Lagarto / El Agua",
            desc: "Representa el agua primordial y la matriz creadora del cosmos. Rige la intuición profunda, la mente subconsciente, las capacidades psíquicas, los sueños y la creatividad artística ilimitada.",
            strengths: ["Intuición psíquica excepcional", "Creatividad artística original y visionaria", "Empatía emocional con el entorno"],
            weaknesses: ["Tendencia a la inestabilidad y cambios emocionales", "Dispersión mental en la vida diaria", "Fácil caída en fantasías o ilusiones"],
            advice: "Canaliza tus profundas mareas emocionales a través del arte y mantén siempre un ancla en la realidad."
        },
        { 
            n: "Iq'",
            animal: "El Viento / El Aliento",
            desc: "Es el soplo sagrado de la vida, el viento purificador y la fuerza de la palabra. Simboliza la comunicación, las ideas brillantes, la imaginación y la flexibilidad mental y espiritual.",
            strengths: ["Elocuencia brillante y persuasiva", "Rapidez e inventiva mental", "Excelente capacidad de adaptación"],
            weaknesses: ["Inconstancia en sus metas a largo plazo", "Impulsividad e indiscreción en el hablar", "Vulnerabilidad a estados de nerviosismo"],
            advice: "Busca momentos de meditación y silencio; tu palabra es medicina cuando fluye desde un corazón en calma."
        },
        { 
            n: "Aq'ab'al",
            animal: "El Amanecer / La Aurora",
            desc: "Simboliza la aurora, el paso misterioso de la oscuridad de la noche a la luz del nuevo día. Representa la dualidad, la renovación celular y del alma, la eterna juventud y las nuevas oportunidades ocultas.",
            strengths: ["Asombrosa capacidad de regenerarse y reinventarse", "Juventud de espíritu y alegría", "Facilidad para hallar soluciones donde otros no las ven"],
            weaknesses: ["Secretismo excesivo en sus asuntos", "Miedo a mostrarse transparente", "Dificultad emocional para cerrar capítulos del pasado"],
            advice: "Honra tus sombras tanto como tu luz; la noche es el útero sagrado donde se engendra tu nuevo amanecer."
        },
        { 
            n: "K'at",
            animal: "La Red / El Fuego",
            desc: "Representa el fuego del hogar y la red que une a la comunidad. Simboliza la acumulación provechosa, la abundancia y la excelente organización, aunque advierte sobre enredos y ataduras.",
            strengths: ["Gran organizador y gestor de proyectos", "Memoria fotográfica y orden extraordinario", "Poder para atraer abundancia física y social"],
            weaknesses: ["Apego posesivo a bienes o personas", "Facilidad para cargarse de problemas de otros", "Sentirse atrapado o limitado por sus propios lazos"],
            advice: "Usa tu red para tejer amor y comunidad, pero ten la sabiduría de soltar los apegos que frenan tu vuelo."
        },
        { 
            n: "Kan",
            animal: "La Serpiente / La Vitalidad",
            desc: "Simboliza la fuerza vital sagrada, la columna vertebral y la sabiduría intuitiva del cuerpo físico. Rige la justicia, el movimiento de la tierra y del cosmos, y la transmutación espiritual.",
            strengths: ["Gran fuerza y vitalidad física", "Justicia innata y ética incorruptible", "Sabiduría instintiva profunda"],
            weaknesses: ["Reacciones de ira o enojo explosivo", "Inflexibilidad de juicio ante los errores ajenos", "Necesidad obsesiva de control"],
            advice: "Eleva tu energía instintiva hacia el servicio espiritual; la verdadera fuerza radica en dominar la propia ira."
        },
        { 
            n: "Kame",
            animal: "La Muerte / El Renacer",
            desc: "Representa la transformación sagrada y el fin de los ciclos. Es el guardián de los ancestros y el portal espiritual. Otorga una inmensa resiliencia, protección sutil y una paz profunda ante la adversidad.",
            strengths: ["Sabiduría espiritual heredada", "Serenidad y temple de acero en las crisis", "Resiliencia sin límites ante pérdidas"],
            weaknesses: ["Atracción inconsciente por la melancolía", "Tendencia a los pesimistas", "Dificultad extrema para dejar ir el pasado"],
            advice: "Comprende que cada fin es solo el inicio de un nivel evolutivo superior; no temas soltar para renacer."
        },
        { 
            n: "Kej",
            animal: "El Venado / La Tierra",
            desc: "Representa a la Madre Tierra y a los cuatro puntos cardinales. Es la energía de la autoridad natural con elegancia, la firmeza moral, el sostén social y la conexión sagrada con la naturaleza salvaje.",
            strengths: ["Liderazgo sólido, firme y muy protector", "Fuerte conexión sanadora con la naturaleza", "Espíritu de servicio noble y leal"],
            weaknesses: ["Gran terquedad e intolerancia mental", "Tendencia a imponer su ley rígidamente", "Evadir la vulnerabilidad emocional"],
            advice: "Permítete sentir y ablandar el corazón; la autoridad más hermosa es aquella que se viste con dulzura."
        },
        { 
            n: "Q'anil",
            animal: "La Semilla / La Creación",
            desc: "Representa la semilla cósmica y la germinación fértil. Rige la paciencia sagrada, el amor incondicional, la gestación de los sueños y la abundancia que surge de respetar el tiempo natural.",
            strengths: ["Paciencia excepcional y constancia", "Gran magnetismo para atraer prosperidad", "Actitud fértil ante la vida y el estudio"],
            weaknesses: ["Ansiedad desmedida por apurar procesos", "Dudas constantes que causan parálisis", "Descuido de su bienestar interior"],
            advice: "Siembra tus intenciones con amor y confía en los ciclos perfectos del universo; cada fruto madurará a su tiempo."
        },
        { 
            n: "Toj",
            animal: "La Ofrenda / El Fuego Sagrado",
            desc: "Es la ley del karma y de correspondencia cósmica: dar para recibir. Representa el fuego de la ceremonia sagrada y la lluvia sanadora. Otorga un altruismo inmenso y una sensibilidad profunda por la humanidad.",
            strengths: ["Altruismo puro y vocación de servicio", "Profunda sensibilidad artística", "Poder ceremonial y de conexión espiritual"],
            weaknesses: ["Cargarse con culpas ajenas de forma dañina", "Inestabilidad emocional repentina", "Tendencia al drama o victimización"],
            advice: "Tu propia luz y alegría son la ofrenda más hermosa que puedes entregar al mundo; no te sacrifiques sufriendo."
        },
        { 
            n: "Tz'i'",
            animal: "El Perro / La Ley Cósmica",
            desc: "Representa la lealtad, la ley divina e inquebrantable, y la justicia. Es el guardián fiel del camino espiritual, protector de los indefensos y mediador natural en la resolución de conflictos.",
            strengths: ["Lealtad incondicional y rectitud ética", "Gran sentido del deber y la justicia", "Inteligencia para asesorar y mediar"],
            weaknesses: ["Tendencia a juzgar severamente a los demás", "Terquedad dogmática en sus ideas", "Profundo rencor si se siente traicionado"],
            advice: "Aplica la justicia del perdón tanto para otros como para ti mismo; la compasión es la ley más alta."
        },
        { 
            n: "B'atz'",
            animal: "El Mono / El Tiempo",
            desc: "Representa el hilo del destino y el inicio del calendario Cholq'ij. Es el tejedor del tiempo y del arte. Otorga genialidad creativa, sentido del humor alegre, mente rápida y un don innato para unir socialmente.",
            strengths: ["Talento artístico y creativo multidisciplinar", "Carisma social alegre y divertido", "Habilidad innata para tejer relaciones"],
            weaknesses: ["Facilidad para la dispersión y la inconstancia", "Falta de seriedad ante compromisos profundos", "Evadir las dificultades usando el sarcasmo"],
            advice: "Honra el hilo de tu destino con disciplina y enfoque; tu inmensa creatividad brilla más cuando es constante."
        },
        { 
            n: "E",
            animal: "El Camino / El Viajero",
            desc: "Simboliza el camino de la vida y el sendero evolutivo. Es la fuerza del viajero, de los diplomáticos y de la sabiduría comercial. Otorga una inmensa adaptabilidad, diplomacia y capacidad de liderazgo guía.",
            strengths: ["Habilidad extraordinaria de diplomacia y negociación", "Gran capacidad de adaptación a nuevas culturas", "Excelente guía físico, mental o espiritual"],
            weaknesses: ["Miedo al estancamiento que genera huida", "Tendencia a ocultar emociones por guardar la paz", "Propensión a la fatiga crónica"],
            advice: "Comprende que el camino de tu vida no es solo llegar a la meta, sino amar y aprender de cada paso en el presente."
        },
        { 
            n: "Aj",
            animal: "La Caña / El Hogar",
            desc: "Simboliza la caña sagrada que sostiene el cielo. Rige la estabilidad familiar, el respeto por el hogar, la moral intachable y la entereza. Otorga una inmensa capacidad de resurrección y regeneración.",
            strengths: ["Integridad y ética moral inquebrantables", "Fuerte instinto protector de su hogar", "Impresionante resiliencia ante caídas de la vida"],
            weaknesses: ["Rigidez mental ante nuevas costumbres", "Fácil susceptibilidad a la crítica o el orgullo", "Sobrecargarse de peso familiar innecesario"],
            advice: "Sé firme como la caña pero aprende a mecerte con el viento de las ideas ajenas para no quebrarte."
        },
        { 
            n: "I'x",
            animal: "El Jaguar / La Madre Tierra",
            desc: "Representa al jaguar sagrado y la magia telúrica de la Madre Tierra. Rige la intuición del poder femenino, el misticismo nocturno, la agudeza mental, la astucia y la sanación holística.",
            strengths: ["Intuición y percepción mística excepcionales", "Gran poder de sanación y magnetismo", "Astucia, reserva y fuerza interior"],
            weaknesses: ["Orgullo que induce al aislamiento solitario", "Desconfianza enfermiza hacia la gente", "Manipulación imperceptible de relaciones"],
            advice: "Comparte tu inmensa magia espiritual con el mundo en lugar de guardarla celosamente en tu cueva."
        },
        { 
            n: "Tz'ikin",
            animal: "El Pájaro / La Visión",
            desc: "Representa la visión elevada de las alturas y la conexión divina. Rige la abundancia financiera, el éxito mercantil, la libertad del alma y la intermediación entre los hombres y el creador.",
            strengths: ["Visión estratégica y de negocios magnífica", "Espíritu optimista, libre y motivador", "Poder para atraer abundancia financiera"],
            weaknesses: ["Tendencia al derroche de recursos", "Inconstancia mental y aburrimiento rápido", "Dificultad extrema para aterrizar ideas"],
            advice: "Para que tu vuelo espiritual y material sea seguro, asegúrate de tejer un nido sólido con tus compromisos diarios."
        },
        { 
            n: "Ajmaq",
            animal: "El Búho / El Perdón",
            desc: "Simboliza el búho de la sabiduría introspectiva, el perdón y la compasión. Rige el perdón incondicional, el aprendizaje derivado de los errores pasados y la conexión con la sabiduría ancestral de los abuelos.",
            strengths: ["Don inigualable para la compasión y el perdón", "Profunda sabiduría fruto del autoanálisis", "Gran consejero emocional y espiritual"],
            weaknesses: ["Tendencia a cargar culpas dolorosas del pasado", "Facilidad para caer en melancolías", "Repetición de errores por no asimilar lecciones"],
            advice: "Libérate de la culpa; el error no existe en el espíritu, es solo la lección sagrada para refinar tu alma."
        },
        { 
            n: "No'j",
            animal: "La Sabiduría / El Intelecto",
            desc: "Es el cerebro del cosmos, la mente lógica, el conocimiento científico y la sabiduría analítica. Representa las ideas nobles, la sed de aprendizaje constante, el intelecto refinado y el pensamiento humanista.",
            strengths: ["Inteligencia lógica y analítica sobresaliente", "Curiosidad intelectual interminable", "Nobleza de carácter y ética intelectual"],
            weaknesses: ["Tendencia a racionalizar en exceso el amor", "Soberbia intelectual y frustración ante otros", "Propensión a sobrecargas mentales y estrés"],
            advice: "Une la sabiduría infinita de tu intelecto con la calidez de tu corazón; solo así hallarás la verdad."
        },
        { 
            n: "Tijax",
            animal: "La Obsidiana / El Cuchillo Curativo",
            desc: "Representa el cuchillo sagrado de obsidiana que corta el mal de raíz. Rige las terapias de curación, la cirugía holística, la decisión tajante y la verdad pura que disuelve la mentira e ilusión mundanas.",
            strengths: ["Gran coraje, valentía y liderazgo guerrero", "Poder sanador de dolencias físicas y energéticas", "Veracidad implacable en su comunicación"],
            weaknesses: ["Lenguaje cortante, áspero e hiriente", "Impulsividad que puede atraer accidentes", "Gusto inconsciente por discusiones o peleas"],
            advice: "Usa la espada de tu verdad con prudencia e inmensa ternura; tu misión sagrada es sanar almas, no dañarlas."
        },
        { 
            n: "Kawoq",
            animal: "La Tormenta / La Comunidad",
            desc: "Representa la fuerza renovadora de la tormenta celestial que riega los campos. Rige la unidad familiar, el amor maternal, la conciencia grupal y la abundancia que surge del bienestar colectivo.",
            strengths: ["Protector amoroso e incansable del hogar", "Liderazgo natural que unifica comunidades", "Generosidad altruista sin condiciones"],
            weaknesses: ["Intromisión excesiva en vidas de seres queridos", "Tendencia a los celos e inseguridad", "Dificultad enorme para decir no y ponerse límites"],
            advice: "La lluvia mesurada da vida al campo, pero una tormenta posesiva puede anegarlo; cultiva espacios sanos."
        }
    ];

    // CONFIGURACIÓN UTC HISTÓRICA EXACTA
    const TONOS = {
        1: { nombre: "Unidad e inicio", desc: "Marca el origen de la energia. Abre caminos, concentra intencion y siembra el proposito que luego tomara forma." },
        2: { nombre: "Dualidad y relacion", desc: "Muestra el encuentro de fuerzas complementarias. Invita a equilibrar opuestos, escuchar y elegir con claridad." },
        3: { nombre: "Movimiento y creacion", desc: "Activa la expresion, el impulso creativo y la primera manifestacion visible de la energia del nawal." },
        4: { nombre: "Base y estabilidad", desc: "Da estructura, orden y sosten. Pide construir con paciencia, disciplina y fundamento firme." },
        5: { nombre: "Accion y trabajo", desc: "Representa el esfuerzo consciente, la responsabilidad y la capacidad de poner la energia en practica." },
        6: { nombre: "Flujo y armonia", desc: "Acomoda la energia para que circule con equilibrio. Favorece acuerdos, adaptacion y continuidad." },
        7: { nombre: "Centro y equilibrio", desc: "Es el punto medio de la trecena. Integra lo espiritual y lo material, mostrando balance y direccion interior." },
        8: { nombre: "Orden y justicia", desc: "Relaciona la energia con la medida correcta, la reciprocidad y el orden sagrado de las acciones." },
        9: { nombre: "Gestacion y profundidad", desc: "Profundiza el proceso interior. Habla de paciencia, maduracion, sensibilidad y fuerza espiritual femenina." },
        10: { nombre: "Manifestacion", desc: "Lleva la energia al plano concreto. Indica resultados visibles, realizacion y responsabilidad sobre lo creado." },
        11: { nombre: "Liberacion y prueba", desc: "Mueve cargas antiguas y pone a prueba la claridad personal. Invita a soltar excesos y purificar intencion." },
        12: { nombre: "Comunidad y comprension", desc: "Une la experiencia individual con el aprendizaje colectivo. Favorece cooperacion, consejo y servicio." },
        13: { nombre: "Culminacion y trascendencia", desc: "Cierra un ciclo y eleva la energia a un nivel espiritual mas alto, preparando un nuevo comienzo." }
    };

    const ANCHOR_DATE = Date.UTC(2012, 11, 21); // 21 de Diciembre de 2012 (UTC)
    const ANCHOR_NUM = 4;
    const ANCHOR_IDX = 0; // Ajpu
    const MAM_CARGADORES = ["No'j", "Iq'", "Kej", "E"];
    const MAM_BASE_YEAR = 1900;
    const MAM_BASE_TONE = 5;

    function isGregorianLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    function countLeapYearsSince1900(year) {
        let count = 0;
        for (let y = MAM_BASE_YEAR; y < year; y++) {
            if (isGregorianLeapYear(y)) count++;
        }
        return count;
    }

    function getMamStartDate(year) {
        const base = Date.UTC(year, 2, 21);
        return new Date(base - countLeapYearsSince1900(year) * 86400000);
    }

    function getMamForYear(year) {
        const yearOffset = year - MAM_BASE_YEAR;
        const nawalName = MAM_CARGADORES[customMod(yearOffset, MAM_CARGADORES.length)];
        const nawalIndex = NAHUALES.findIndex((nawal) => nawal.n === nawalName);
        return {
            year,
            tone: toneWithOffset(MAM_BASE_TONE + yearOffset, 0),
            idx: nawalIndex,
            nawal: NAHUALES[nawalIndex],
            startDate: getMamStartDate(year),
            endDate: new Date(getMamStartDate(year + 1).getTime() - 86400000)
        };
    }

    function getMamForBirthDate(targetUtc) {
        const date = new Date(targetUtc);
        let mam = getMamForYear(date.getUTCFullYear());
        if (targetUtc < mam.startDate.getTime()) {
            mam = getMamForYear(date.getUTCFullYear() - 1);
        }
        return mam;
    }

    function formatMamDate(date) {
        return date.toLocaleDateString('es-GT', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });
    }

    function inicializarEventosUI() {
        const accordionToggle = document.getElementById('accordionToggle');
        if (accordionToggle) accordionToggle.addEventListener('click', toggleAccordion);

        const calculateBtn = document.getElementById('calculateBtn');
        if (calculateBtn) calculateBtn.addEventListener('click', iniciarCalculoConAnimacion);

        const printBtn = document.getElementById('printBtn');
        if (printBtn) printBtn.addEventListener('click', () => window.print());

        document.querySelectorAll('[data-scroll-target]').forEach((node) => {
            const activateNode = () => {
                const codexIndex = Number(node.dataset.codexIndex);
                if (Number.isInteger(codexIndex) && codexIndex >= 0) {
                    const visibleTone = Number(node.dataset.codexTone || node.querySelector('.node-arabic-num')?.textContent);
                    mostrarDetalleCodice(codexIndex, visibleTone);
                    return;
                }
                scrollToCard(node.dataset.scrollTarget);
            };
            node.addEventListener('click', activateNode);
            node.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    activateNode();
                }
            });
        });
    }


    function inicializarBotonVolverArriba() {
        const backBtn = document.getElementById('backToTopBtn');
        if (!backBtn) return;

        const toggleBackButton = () => {
            backBtn.classList.toggle('visible', window.scrollY > 420);
        };

        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        window.addEventListener('scroll', toggleBackButton, { passive: true });
        toggleBackButton();
    }

    function registrarServiceWorker() {
        if ('serviceWorker' in navigator && location.protocol !== 'file:') {
            navigator.serviceWorker.register('service-worker.js').catch(() => {});
        }
    }

    // Inicializar la fecha del input con la fecha actual local e iniciar el Códice Sagrado
    window.addEventListener('DOMContentLoaded', () => {
        const dateInput = document.getElementById('dateInput');
        if (dateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            dateInput.value = `${yyyy}-${mm}-${dd}`;
        }
        inicializarEventosUI();
        inicializarBotonVolverArriba();
        registrarServiceWorker();
        inicializarCodice();
    });

    function customMod(n, m) { 
        return ((n % m) + m) % m; 
    }

    function cerrarIntroAccordion() {
        const content = document.getElementById('accContent');
        const icon = document.getElementById('accIcon');
        const toggle = document.getElementById('accordionToggle');
        if (content) content.classList.remove('open');
        if (icon) icon.innerText = '▼';
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    function toggleAccordion() {
        const content = document.getElementById('accContent');
        const icon = document.getElementById('accIcon');
        if (content.classList.contains('open')) {
            content.classList.remove('open');
            icon.innerText = '▼';
            const toggle = document.getElementById('accordionToggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        } else {
            content.classList.add('open');
            icon.innerText = '▲';
            const toggle = document.getElementById('accordionToggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'true');
        }
    }

    // GLIFOS 3D OPTIMIZADOS: usa PNG locales y conserva el SVG como respaldo.
    const NAHUAL_GLYPH_FILES = {
        "Ajpu": "ajpu.png",
        "Imox": "imox.png",
        "Iq'": "iq.png",
        "Aq'ab'al": "aqabal.png",
        "K'at": "kat.png",
        "Kan": "kan.png",
        "Kame": "kame.png",
        "Kej": "kej.png",
        "Q'anil": "qanil.png",
        "Toj": "toj.png",
        "Tz'i'": "tzi.png",
        "B'atz'": "batz.png",
        "E": "e.png",
        "Aj": "aj.png",
        "I'x": "ix.png",
        "Tz'ikin": "tzikin.png",
        "Ajmaq": "ajmaq.png",
        "No'j": "noj.png",
        "Tijax": "tijax.png",
        "Kawoq": "kawoq.png"
    };

    function escapeAttribute(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function renderGlyphFallbackImage(img) {
        const wrapper = document.createElement('span');
        wrapper.innerHTML = getNahualGlyphFallbackSVG(img.dataset.nahual, Number(img.dataset.size) || 40);
        img.replaceWith(wrapper.firstElementChild);
    }

    function getNahualGlyphSVG(name, size = 40) {
        const fileName = NAHUAL_GLYPH_FILES[name];
        if (!fileName) return getNahualGlyphFallbackSVG(name, size);
        const safeName = escapeAttribute(name);
        const numericSize = Number(size) || 40;
        return `<img class="nawal-glyph-3d" src="assets/images/glifos-3d/${fileName}" alt="Glifo 3D de ${safeName}" width="${numericSize}" height="${numericSize}" loading="lazy" data-nahual="${safeName}" data-size="${numericSize}" onerror="renderGlyphFallbackImage(this)">`;
    }

    // GENERADOR DE GLIFOS VECTORIALES INTEGRADO (respaldo minimalista)
    function getNahualGlyphFallbackSVG(name, size = 40) {
        let svg = `<svg width="${size}" height="${size}" viewBox="0 0 40 40" class="mayan-glyph-svg" xmlns="http://www.w3.org/2000/svg">`;
        let paths = "";
        
        // Cartucho tradicional redondeado para enmarcar el glifo maya
        paths += `<rect x="2" y="2" width="36" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.3" />`;
        
        switch (name) {
            case "Ajpu":
                paths += `
                    <circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="17.5" cy="18.5" r="1" fill="currentColor" />
                    <circle cx="22.5" cy="18.5" r="1" fill="currentColor" />
                    <path d="M17.5 22.5 Q20 24 22.5 22.5" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                    <path d="M20 2 L18.5 7.5 H21.5 Z M20 38 L18.5 32.5 H21.5 Z M2 20 L7.5 18.5 V21.5 Z M38 20 L32.5 18.5 V21.5 Z" fill="currentColor" />
                `;
                break;
            case "Imox":
                paths += `
                    <path d="M11 14 C15 11, 15 17, 20 14 C25 11, 25 17, 29 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M11 20 C15 17, 15 23, 20 20 C25 17, 25 23, 29 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M11 26 C15 23, 15 29, 20 26 C25 23, 25 29, 29 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <line x1="20" y1="8" x2="20" y2="32" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3" />
                `;
                break;
            case "Iq'":
                paths += `
                    <path d="M14 12 H26 V18 H22 V28 H18 V18 H14 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                    <circle cx="20" cy="23" r="1.5" fill="currentColor" />
                `;
                break;
            case "Aq'ab'al":
                paths += `
                    <line x1="20" y1="6" x2="20" y2="34" stroke="currentColor" stroke-width="1.5" />
                    <path d="M7 11 L19 23 M7 18 L19 30 M7 25 L15 33" stroke="currentColor" stroke-width="1" stroke-opacity="0.5" />
                    <path d="M20 15 A5 5 0 0 1 20 25 Z" fill="currentColor" />
                    <line x1="20" y1="20" x2="30" y2="20" stroke="currentColor" stroke-width="1.5" />
                    <line x1="20" y1="20" x2="27" y2="13" stroke="currentColor" stroke-width="1.2" />
                    <line x1="20" y1="20" x2="27" y2="27" stroke="currentColor" stroke-width="1.2" />
                `;
                break;
            case "K'at":
                paths += `
                    <path d="M10 10 L30 30 M10 16 L24 30 M16 10 L30 24 M30 10 L10 30 M30 16 L16 30 M24 10 L10 24" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                    <circle cx="20" cy="20" r="4.5" fill="rgba(8,8,12,0.95)" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="20" cy="20" r="1" fill="currentColor" />
                `;
                break;
            case "Kan":
                paths += `
                    <path d="M20 9 C26 13, 26 18, 20 22 C14 26, 14 31, 20 35" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    <circle cx="20" cy="7" r="3" fill="currentColor" />
                    <path d="M17 6.5 C16 5, 14 5, 14 5" fill="none" stroke="currentColor" stroke-width="1" />
                `;
                break;
            case "Kame":
                paths += `
                    <path d="M13 22 A7 7 0 0 1 27 22 V27 A3 3 0 0 1 24 30 H16 A3 3 0 0 1 13 27 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="17.5" cy="19" r="2" fill="currentColor" />
                    <circle cx="22.5" cy="19" r="2" fill="currentColor" />
                    <path d="M20 22 L18.5 24.5 H21.5 Z" fill="currentColor" />
                    <line x1="16.5" y1="27" x2="16.5" y2="30" stroke="currentColor" stroke-width="1" />
                    <line x1="20" y1="27" x2="20" y2="30" stroke="currentColor" stroke-width="1" />
                    <line x1="23.5" y1="27" x2="23.5" y2="30" stroke="currentColor" stroke-width="1" />
                `;
                break;
            case "Kej":
                paths += `
                    <path d="M18 30 C18 20, 11 16, 11 9 M15 17 C11 15, 9 10, 9 10 M17 23 C14 20, 13 15, 13 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    <path d="M22 30 C22 20, 29 16, 29 9 M25 17 C29 15, 31 10, 31 10 M23 23 C26 20, 27 15, 27 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    <circle cx="20" cy="30" r="2" fill="currentColor" />
                `;
                break;
            case "Q'anil":
                paths += `
                    <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <line x1="20" y1="9" x2="20" y2="31" stroke="currentColor" stroke-width="1.2" />
                    <line x1="9" y1="20" x2="31" y2="20" stroke="currentColor" stroke-width="1.2" />
                    <circle cx="15" cy="15" r="1.5" fill="currentColor" />
                    <circle cx="25" cy="15" r="1.5" fill="currentColor" />
                    <circle cx="15" cy="25" r="1.5" fill="currentColor" />
                    <circle cx="25" cy="25" r="1.5" fill="currentColor" />
                `;
                break;
            case "Toj":
                paths += `
                    <circle cx="20" cy="21" r="10" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="20" cy="16.5" r="1.5" fill="currentColor" />
                    <circle cx="16" cy="23.5" r="1.5" fill="currentColor" />
                    <circle cx="24" cy="23.5" r="1.5" fill="currentColor" />
                    <path d="M20 11 C17 8, 20 3, 20 3 C20 3, 23 8, 20 11 Z" fill="currentColor" />
                `;
                break;
            case "Tz'i'":
                paths += `
                    <path d="M20 26 C23 26, 25 24, 25 21 C25 19, 23 19, 20 19 C17 19, 15 19, 15 21 C15 24, 17 26, 20 26 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="12.5" cy="15.5" r="2.2" fill="currentColor" />
                    <circle cx="17.5" cy="12.5" r="2.2" fill="currentColor" />
                    <circle cx="22.5" cy="12.5" r="2.2" fill="currentColor" />
                    <circle cx="27.5" cy="15.5" r="2.2" fill="currentColor" />
                `;
                break;
            case "B'atz'":
                paths += `
                    <path d="M20 20 A 11 11 0 1 1 21.5 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M20 20 A 7 7 0 1 0 21 13.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M20 20 A 3 3 0 1 1 20.5 17.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                `;
                break;
            case "E":
                paths += `
                    <path d="M10 30 C13 22, 17 18, 12 12 C8 7, 16 5, 26 8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <circle cx="17" cy="24" r="2" fill="currentColor" />
                    <circle cx="19" cy="16" r="2" fill="currentColor" />
                    <circle cx="23" cy="10" r="2" fill="currentColor" />
                `;
                break;
            case "Aj":
                paths += `
                    <line x1="16" y1="8" x2="16" y2="32" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    <line x1="24" y1="8" x2="24" y2="32" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    <line x1="16" y1="12" x2="24" y2="12" stroke="currentColor" stroke-width="1.5" />
                    <line x1="16" y1="20" x2="24" y2="20" stroke="currentColor" stroke-width="1.5" />
                    <line x1="16" y1="28" x2="24" y2="28" stroke="currentColor" stroke-width="1.5" />
                    <path d="M16 16 C12 15, 11 12, 11 12" fill="none" stroke="currentColor" stroke-width="1" />
                    <path d="M24 24 C28 23, 29 20, 29 20" fill="none" stroke="currentColor" stroke-width="1" />
                `;
                break;
            case "I'x":
                paths += `
                    <circle cx="13" cy="13" r="2" fill="currentColor" />
                    <circle cx="27" cy="13" r="2" fill="currentColor" />
                    <circle cx="20" cy="27" r="2" fill="currentColor" />
                    <path d="M11 20 Q15 18 19 20" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M21 20 Q25 18 29 20" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M20 22 L17.5 24 H22.5 Z" fill="currentColor" />
                `;
                break;
            case "Tz'ikin":
                paths += `
                    <path d="M20 34 C20 22, 9 17, 5 12 C14 14, 20 20, 20 20 C20 20, 26 14, 35 12 C31 17, 20 22, 20 34 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                    <circle cx="20" cy="16" r="2.5" stroke="currentColor" stroke-width="1" fill="currentColor" />
                `;
                break;
            case "Ajmaq":
                paths += `
                    <circle cx="15.5" cy="20" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="15.5" cy="20" r="1.5" fill="currentColor" />
                    <circle cx="24.5" cy="20" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="24.5" cy="20" r="1.5" fill="currentColor" />
                    <path d="M20 22 L18.5 25 H21.5 Z" fill="currentColor" />
                `;
                break;
            case "No'j":
                paths += `
                    <path d="M10 20 Q15 12 20 20 T30 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    <path d="M30 20 Q25 28 20 20 T10 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1 2" stroke-linecap="round" />
                    <circle cx="20" cy="20" r="2" fill="currentColor" />
                `;
                break;
            case "Tijax":
                paths += `
                    <path d="M20 5 L13 18 H17.5 V30 H22.5 V18 H27 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                    <line x1="20" y1="5" x2="20" y2="30" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="20" cy="33" r="1" fill="currentColor" />
                `;
                break;
            case "Kawoq":
                paths += `
                    <path d="M13 23 C11 21, 10 17, 14 15 C15 11, 23 10, 26 14 C30 16, 30 21, 27 23 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                    <line x1="15" y1="26" x2="15" y2="29" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
                    <line x1="20" y1="26" x2="20" y2="31" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
                    <line x1="25" y1="26" x2="25" y2="29" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
                `;
                break;
        }
        
        svg += paths;
        svg += `</svg>`;
        return svg;
    }

    function getMayanNumeralSVG(num) {
        const dots = num % 5;
        const bars = Math.floor(num / 5);
        
        let svg = `<svg width="50" height="24" viewBox="0 0 50 24" class="mayan-number-svg" xmlns="http://www.w3.org/2000/svg">`;
        
        // Renderizar puntos (1 punto = 1)
        if (dots > 0) {
            const dotRadius = 2.5;
            const dotSpacing = 8;
            const totalDotWidth = (dots - 1) * dotSpacing;
            const startX = (50 - totalDotWidth) / 2;
            const cy = 5;
            
            for (let i = 0; i < dots; i++) {
                const cx = startX + i * dotSpacing;
                svg += `<circle cx="${cx}" cy="${cy}" r="${dotRadius}" fill="currentColor" />`;
            }
        }
        
        // Renderizar barras (1 barra = 5)
        if (bars > 0) {
            const barWidth = 30;
            const barHeight = 3.5;
            const rx = 1;
            const barX = (50 - barWidth) / 2;
            const gap = 3.5;
            
            let startY = 11;
            
            // Centrar si no hay puntos
            if (dots === 0) {
                if (bars === 1) startY = 10;
                else if (bars === 2) startY = 8;
            }
            
            for (let i = 0; i < bars; i++) {
                const cy = startY + i * (barHeight + gap);
                svg += `<rect x="${barX}" y="${cy}" width="${barWidth}" height="${barHeight}" rx="${rx}" fill="currentColor" stroke="none" />`;
            }
        }
        
        svg += `</svg>`;
        return svg;
    }

    function getDirectionColorClass(idx) {
        // En base a la lista 0-indexada de NAHUALES (Ajpu es 0):
        // 0: Amarillo (Sur), 1: Rojo (Este), 2: Blanco (Norte), 3: Negro (Oeste)
        const remainder = idx % 4;
        if (remainder === 1) return { name: "Rojo (Este)", element: "Fuego", class: "rojo", badge: "bg-rojo" };
        if (remainder === 2) return { name: "Blanco (Norte)", element: "Aire", class: "blanco", badge: "bg-blanco" };
        if (remainder === 3) return { name: "Negro (Oeste)", element: "Tierra", class: "negro", badge: "bg-negro" };
        return { name: "Amarillo (Sur)", element: "Agua", class: "amarillo", badge: "bg-amarillo" };
    }

    function scrollToCard(cardId) {
        const element = document.getElementById(cardId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Efecto sutil de parpadeo para indicar selección
            element.style.outline = '2px solid var(--gold)';
            setTimeout(() => {
                element.style.outline = 'none';
            }, 1500);
        }
    }

    function iniciarCalculoConAnimacion() {
        const input = document.getElementById('dateInput').value;
        if(!input) return;

        cerrarIntroAccordion();

        // Ocultar layout anterior y mostrar animación solar
        document.getElementById('crossLayout').style.display = 'none';
        const mamSummaryReset = document.getElementById('mamSummary');
        if (mamSummaryReset) mamSummaryReset.style.display = 'none';
        document.getElementById('influencePanel').style.display = 'none';
        document.getElementById('actionsArea').style.display = 'none';
        
        const loader = document.getElementById('solarLoader');
        loader.style.display = 'flex';

        // Pequeño retardo místico y computacional para la experiencia del usuario (800ms)
        setTimeout(() => {
            loader.style.display = 'none';
            calcularCruz();
        }, 800);
    }

    function setTextContent(id, text) {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
    }
    
    function setInnerHTML(id, html) {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    }
    
    function setBadge(id, text, className) {
        const el = document.getElementById(id);
        if (el) {
            el.innerText = text;
            el.className = className;
        }
    }

    function toneWithOffset(baseTone, offset) {
        let tone = customMod(baseTone + offset, 13);
        return tone === 0 ? 13 : tone;
    }

    function renderExpandedCrossCell(nodeId, prefix, cell, forcedBorderClass) {
        const borderClass = forcedBorderClass || `border-${cell.dir.class}`;
        updateNodeElement(nodeId, prefix, cell.num, cell.nawal.n, cell.nawal.animal, borderClass, cell.idx, cell.num);
    }

    function calcularCruz() {
        const dateInput = document.getElementById('dateInput');
        if (!dateInput) return;
        const input = dateInput.value;
        if(!input) {
            alert("Por favor, selecciona o ingresa una fecha de nacimiento válida.");
            return;
        }
        
        const parts = input.split('-');
        if (parts.length < 3) {
            alert("Por favor, ingresa una fecha en formato válido (AAAA-MM-DD).");
            return;
        }
        
        // Forzar cálculo en base a UTC para evitar desfases de zonas horarias locales
        const target = Date.UTC(parts[0], parts[1]-1, parts[2]);
        
        if (isNaN(target)) {
            alert("La fecha seleccionada no es válida. Por favor, corrígela.");
            return;
        }
        
        const diffTime = target - ANCHOR_DATE;
        const diffDays = Math.round(diffTime / 86400000);

        // 1. CÁLCULO DE NÚMEROS Y SIGNOS
        const numC = toneWithOffset(ANCHOR_NUM + diffDays, 0);
        const idxC = customMod(ANCHOR_IDX + diffDays, 20);

        const expandedCells = {
            concLeft:  { idxOffset:  6, toneOffset: -1 },
            conc:      { idxOffset: 12, toneOffset:  5 },
            concRight: { idxOffset: -2, toneOffset: -2 },
            left:      { idxOffset: -6, toneOffset:  7 },
            birth:     { idxOffset:  0, toneOffset:  0 },
            right:     { idxOffset:  6, toneOffset:  6 },
            destLeft:  { idxOffset:  2, toneOffset:  2 },
            dest:      { idxOffset:  8, toneOffset:  8 },
            destRight: { idxOffset: -6, toneOffset:  1 }
        };

        const cross = Object.fromEntries(Object.entries(expandedCells).map(([key, cell]) => {
            const idx = customMod(idxC + cell.idxOffset, 20);
            return [key, {
                idx,
                num: toneWithOffset(numC, cell.toneOffset),
                dir: getDirectionColorClass(idx),
                nawal: NAHUALES[idx]
            }];
        }));

        const idxConc = cross.conc.idx;
        const idxDest = cross.dest.idx;
        const idxRight = cross.right.idx;
        const idxLeft = cross.left.idx;
        const numConc = cross.conc.num;
        const numDest = cross.dest.num;
        const numRight = cross.right.num;
        const numLeft = cross.left.num;

        // Obtener datos direccionales y de color
        const dirBirth = getDirectionColorClass(idxC);
        const dirConc = cross.conc.dir;
        const dirDest = cross.dest.dir;
        const dirRight = cross.right.dir;
        const dirLeft = cross.left.dir;
        const mam = getMamForBirthDate(target);
        const dirMam = getDirectionColorClass(mam.idx);

        // 2. RENDERIZADO VISUAL EN LA CRUZ AMPLIADA 3x3
        renderExpandedCrossCell('node-concepcion-izquierda', 'concLeft', cross.concLeft);
        renderExpandedCrossCell('node-concepcion', 'conc', cross.conc);
        renderExpandedCrossCell('node-concepcion-derecha', 'concRight', cross.concRight);
        renderExpandedCrossCell('node-izquierda', 'left', cross.left);
        renderExpandedCrossCell('node-nacimiento', 'birth', cross.birth, 'border-nacimiento');
        renderExpandedCrossCell('node-derecha', 'right', cross.right);
        renderExpandedCrossCell('node-destino-izquierda', 'destLeft', cross.destLeft);
        renderExpandedCrossCell('node-destino', 'dest', cross.dest);
        renderExpandedCrossCell('node-destino-derecha', 'destRight', cross.destRight);

        // Mostrar layout
        const crossLayout = document.getElementById('crossLayout');
        if (crossLayout) crossLayout.style.display = 'flex';

        const mamSummary = document.getElementById('mamSummary');
        if (mamSummary) mamSummary.style.display = 'flex';
        setInnerHTML('mamSummaryGlyph', getNahualGlyphSVG(mam.nawal.n, 48));
        setTextContent('mamSummaryTitle', `${mam.tone} ${mam.nawal.n} - ${mam.nawal.animal}`);
        setInnerHTML('mamSummaryCycle', `<b>Inicio del ciclo:</b> ${formatMamDate(mam.startDate)} | <b>Cierre:</b> ${formatMamDate(mam.endDate)} | <b>Vigencia:</b> ${mam.year}`);
        setInnerHTML('mamSummaryTone', `<b>Tono del cargador:</b> ${mam.tone}. Esta energia sostiene el clima espiritual del periodo de tu nacimiento.`);

        // 3. RENDERIZADO DE EXPLICACIONES DETALLADAS

        // CARD 1: NACIMIENTO (CENTRO)
        setTextContent('descBirthTitle', `${numC} ${NAHUALES[idxC].n} (${NAHUALES[idxC].animal})`);
        setBadge('badgeBirthDirection', `Dirección: ${dirBirth.name}`, `badge ${dirBirth.badge}`);
        setBadge('badgeBirthElement', `Elemento: ${dirBirth.element}`, `badge ${dirBirth.badge}`);
        setInnerHTML('descBirthGlyph', getNahualGlyphSVG(NAHUALES[idxC].n, 38));
        setInnerHTML('descBirthText', `<b>Tu esencia principal:</b> Naciste bajo la regencia cósmica del Nahual <b>${NAHUALES[idxC].n}</b> con el tono <b>${numC}</b>. ${NAHUALES[idxC].desc}`);
        fillList('listBirthStrengths', NAHUALES[idxC].strengths);
        fillList('listBirthWeaknesses', NAHUALES[idxC].weaknesses);
        setTextContent('boxBirthAdvice', NAHUALES[idxC].advice);

        // CARD 2: CONCEPCIÓN (ARRIBA)
        setTextContent('descConcTitle', `Concepción: ${numConc} ${NAHUALES[idxConc].n} (${NAHUALES[idxConc].animal})`);
        setBadge('badgeConcDirection', `Dirección: ${dirConc.name}`, `badge ${dirConc.badge}`);
        setBadge('badgeConcElement', `Elemento: ${dirConc.element}`, `badge ${dirConc.badge}`);
        setInnerHTML('descConcGlyph', getNahualGlyphSVG(NAHUALES[idxConc].n, 38));
        setInnerHTML('descConcText', `Tu momento de gestación fue iluminado por <b>${NAHUALES[idxConc].n} ${numConc}</b>. ${NAHUALES[idxConc].desc}`);
        fillList('listConcStrengths', NAHUALES[idxConc].strengths);
        fillList('listConcWeaknesses', NAHUALES[idxConc].weaknesses);
        setTextContent('boxConcAdvice', NAHUALES[idxConc].advice);

        // CARD 3: DESTINO (ABAJO)
        setTextContent('descDestTitle', `Destino: ${numDest} ${NAHUALES[idxDest].n} (${NAHUALES[idxDest].animal})`);
        setBadge('badgeDestDirection', `Dirección: ${dirDest.name}`, `badge ${dirDest.badge}`);
        setBadge('badgeDestElement', `Elemento: ${dirDest.element}`, `badge ${dirDest.badge}`);
        setInnerHTML('descDestGlyph', getNahualGlyphSVG(NAHUALES[idxDest].n, 38));
        setInnerHTML('descDestText', `Te diriges en madurez espiritual a fusionarte con la energía de <b>${NAHUALES[idxDest].n} ${numDest}</b>. ${NAHUALES[idxDest].desc}`);
        fillList('listDestStrengths', NAHUALES[idxDest].strengths);
        fillList('listDestWeaknesses', NAHUALES[idxDest].weaknesses);
        setTextContent('boxDestAdvice', NAHUALES[idxDest].advice);

        // CARD 4: BRAZO DERECHO (MATERIAL)
        setTextContent('descRightTitle', `Fuerza Material: ${numRight} ${NAHUALES[idxRight].n} (${NAHUALES[idxRight].animal})`);
        setBadge('badgeRightDirection', `Dirección: ${dirRight.name}`, `badge ${dirRight.badge}`);
        setBadge('badgeRightElement', `Elemento: ${dirRight.element}`, `badge ${dirRight.badge}`);
        setInnerHTML('descRightGlyph', getNahualGlyphSVG(NAHUALES[idxRight].n, 38));
        setInnerHTML('descRightText', `Tu sustento social y material está regido por <b>${NAHUALES[idxRight].n} ${numRight}</b>. ${NAHUALES[idxRight].desc}`);
        fillList('listRightStrengths', NAHUALES[idxRight].strengths);
        fillList('listRightWeaknesses', NAHUALES[idxRight].weaknesses);
        setTextContent('boxRightAdvice', NAHUALES[idxRight].advice);

        // CARD 5: BRAZO IZQUIERDO (ESPIRITUAL)
        setTextContent('descLeftTitle', `Fuerza Espiritual: ${numLeft} ${NAHUALES[idxLeft].n} (${NAHUALES[idxLeft].animal})`);
        setBadge('badgeLeftDirection', `Dirección: ${dirLeft.name}`, `badge ${dirLeft.badge}`);
        setBadge('badgeLeftElement', `Elemento: ${dirLeft.element}`, `badge ${dirLeft.badge}`);
        setInnerHTML('descLeftGlyph', getNahualGlyphSVG(NAHUALES[idxLeft].n, 38));
        setInnerHTML('descLeftText', `Tu mundo íntimo y psíquico es guiado por <b>${NAHUALES[idxLeft].n} ${numLeft}</b>. ${NAHUALES[idxLeft].desc}`);
        fillList('listLeftStrengths', NAHUALES[idxLeft].strengths);
        fillList('listLeftWeaknesses', NAHUALES[idxLeft].weaknesses);
        setTextContent('boxLeftAdvice', NAHUALES[idxLeft].advice);

        // CARD 6: RI MAM / CARGADOR DEL AÑO
        setTextContent('descMamTitle', `${mam.tone} ${mam.nawal.n} (${mam.nawal.animal})`);
        setBadge('badgeMamStart', `Inicio: ${formatMamDate(mam.startDate)}`, `badge ${dirMam.badge}`);
        setBadge('badgeMamPeriod', `Vigencia: ${mam.year}`, `badge ${dirMam.badge}`);
        setInnerHTML('descMamGlyph', getNahualGlyphSVG(mam.nawal.n, 38));
        setInnerHTML('descMamText', `<b>Ri MAM o cargador del año:</b> Tu fecha pertenece al ciclo anual iniciado el <b>${formatMamDate(mam.startDate)}</b> y cerrado el <b>${formatMamDate(mam.endDate)}</b>. Este año está sostenido por <b>${mam.tone} ${mam.nawal.n}</b>, una energía que acompaña el clima espiritual del período de tu nacimiento. ${mam.nawal.desc}`);
        setTextContent('boxMamAdvice', `Lectura del cargador: ${mam.nawal.advice}`);

        // Mostrar paneles explicativos y botón de impresión
        const influencePanel = document.getElementById('influencePanel');
        if (influencePanel) influencePanel.style.display = 'block';
        
        const actionsArea = document.getElementById('actionsArea');
        if (actionsArea) actionsArea.style.display = 'flex';

        // Modificar cabecera
        const mainTitle = document.getElementById('mainTitle');
        if (mainTitle) mainTitle.innerText = `Cruz de: ${numC} ${NAHUALES[idxC].n}`;
    }

    function formatNodeAnimalName(animal) {
        if (!animal) return '';
        return animal
            .replace(/^(El|La)\s+/i, '')
            .replace(/\s+\/\s+(El|La)\s+/gi, ' / ')
            .replace(/\s+\/\s+/g, ' / ');
    }

    function updateNodeElement(nodeId, prefix, num, name, animal, borderClass, codexIndex, codexTone) {
        const node = document.getElementById(nodeId);
        if (!node) return;
        
        // Limpiar únicamente las clases de bordes previas, dejando las posicionales intactas
        node.classList.remove('border-rojo', 'border-blanco', 'border-negro', 'border-amarillo', 'border-nacimiento');
        node.classList.add(borderClass);
        if (Number.isInteger(codexIndex) && codexIndex >= 0) {
            node.dataset.codexIndex = String(codexIndex);
            if (Number.isInteger(codexTone) && codexTone >= 1) {
                node.dataset.codexTone = String(codexTone);
            }
            node.setAttribute('aria-label', `Ver detalle de ${num} ${name}`);
        }

        // Actualizar número maya y arábigo
        const container = document.getElementById(prefix + 'NumContainer');
        if (container) {
            container.innerHTML = `
                ${getMayanNumeralSVG(num)}
                <span class="node-arabic-num">${num}</span>
            `;
        }
        
        // Renderizar e inyectar el Glifo Vectorial en el nodo
        const glyphContainer = document.getElementById(prefix + 'GlyphContainer');
        if (glyphContainer) {
            glyphContainer.innerHTML = getNahualGlyphSVG(name, nodeId === 'node-nacimiento' ? 58 : 48);
        }
        
        // Actualizar nombre y nombre descriptivo en español
        const nameElement = document.getElementById(prefix + 'Name');
        if (nameElement) nameElement.innerText = name;

        const animalElement = document.getElementById(prefix + 'Animal');
        if (animalElement) animalElement.innerText = formatNodeAnimalName(animal);
    }

    function fillList(listId, itemsArray) {
        const list = document.getElementById(listId);
        if (!list) return;
        list.innerHTML = '';
        if (!itemsArray) return;
        itemsArray.forEach(item => {
            const li = document.createElement('li');
            const firstSpace = item.indexOf(' ');
            const strong = document.createElement('b');
            strong.textContent = firstSpace === -1 ? item : item.substring(0, firstSpace);
            li.appendChild(strong);
            if (firstSpace !== -1) li.appendChild(document.createTextNode(item.substring(firstSpace)));
            list.appendChild(li);
        });
    }

    // ==========================================================================
    // INTERACTIVIDAD Y LÓGICA DEL CÓDICE SAGRADO DE LOS 20 NAHUALES
    // ==========================================================================
    function inicializarCodice() {
        const grid = document.getElementById('codexGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        NAHUALES.forEach((nawal, idx) => {
            const dirData = getDirectionColorClass(idx);
            const cardHtml = `
                <div class="codex-item border-${dirData.class}" role="button" tabindex="0" data-codex-index="${idx}" aria-label="Ver detalle de ${nawal.n}">
                    <div class="codex-item-glyph">${getNahualGlyphSVG(nawal.n, 36)}</div>
                    <span class="codex-item-name">${nawal.n}</span>
                    <span class="codex-item-animal">${nawal.animal.split(' / ')[0]}</span>
                </div>
            `;
            grid.insertAdjacentHTML('beforeend', cardHtml);
        });

        grid.querySelectorAll('[data-codex-index]').forEach((item) => {
            const openCodexItem = () => mostrarDetalleCodice(Number(item.dataset.codexIndex));
            item.addEventListener('click', openCodexItem);
            item.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openCodexItem();
                }
            });
        });
    }

    function mostrarDetalleCodice(idx, tone) {
        const container = document.getElementById('codexDetailContainer');
        if (!container) return;
        
        const nawal = NAHUALES[idx];
        const dirData = getDirectionColorClass(idx);
        const toneData = TONOS[tone];
        const toneHtml = toneData ? `
                    <div class="advice-box tone-detail-box">
                        <b>Tono ${tone}: ${toneData.nombre}</b><br>
                        ${toneData.desc}
                    </div>` : '';
        
        // Rellenar con la tarjeta detallada
        container.innerHTML = `
            <div class="card pos-${dirData.class}" style="margin: 0; position: relative; animation: fadeInUp 0.5s ease;">
                <button class="codex-close-btn" type="button" aria-label="Cerrar detalle del códice" data-close-codex>✕</button>
                <div class="card-header-row">
                    <div class="card-title-block">
                        <div class="card-glyph-container" style="width: 58px; height: 58px; border-color: var(--color-${dirData.class === 'blanco' ? 'north' : dirData.class === 'rojo' ? 'east' : dirData.class === 'negro' ? 'west' : 'south'}); box-shadow: 0 0 15px rgba(255,255,255,0.05);">
                            ${getNahualGlyphSVG(nawal.n, 42)}
                        </div>
                        <div class="card-meta-title">
                            <span class="card-subtitle">${nawal.animal}</span>
                            <h3>${nawal.n}</h3>
                        </div>
                    </div>
                    <div class="card-badges">
                        ${toneData ? `<span class="badge ${dirData.badge}">Tono: ${tone}</span>` : ''}
                        <span class="badge ${dirData.badge}">Dirección: ${dirData.name}</span>
                        <span class="badge ${dirData.badge}">Elemento: ${dirData.element}</span>
                    </div>
                </div>
                <div class="card-content">
                    ${toneHtml}
                    <p class="card-desc-p"><b>Energía del Códice Sagrado:</b> ${nawal.desc}</p>
                    <div class="bullets-container">
                        <div>
                            <b style="color: var(--gold)">Fortalezas y Luz:</b>
                            <ul class="bullet-list">
                                ${nawal.strengths.map(s => {
                                    const firstSpace = s.indexOf(' ');
                                    if (firstSpace === -1) return `<li><b>${s}</b></li>`;
                                    return `<li><b>${s.substring(0, firstSpace)}</b>${s.substring(firstSpace)}</li>`;
                                }).join('')}
                            </ul>
                        </div>
                        <div>
                            <b style="color: #ff8888">Desafíos y Sombras:</b>
                            <ul class="bullet-list">
                                ${nawal.weaknesses.map(w => {
                                    const firstSpace = w.indexOf(' ');
                                    if (firstSpace === -1) return `<li><b>${w}</b></li>`;
                                    return `<li><b>${w.substring(0, firstSpace)}</b>${w.substring(firstSpace)}</li>`;
                                }).join('')}
                            </ul>
                        </div>
                    </div>
                    <div class="advice-box">${nawal.advice}</div>
                </div>
            </div>
        `;
        
        const closeBtn = container.querySelector('[data-close-codex]');
        if (closeBtn) closeBtn.addEventListener('click', cerrarDetalleCodice);

        container.classList.add('open');
        
        // Scroll suave al contenedor de detalle
        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 150);
    }

    function cerrarDetalleCodice() {
        const container = document.getElementById('codexDetailContainer');
        if (container) {
            container.classList.remove('open');
        }
    }





