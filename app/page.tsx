"use client";

import React from "react";

export default function LongDistanceGiftPage() {
  const [lang, setLang] = React.useState<"en" | "es">("en");

  const content = {
    en: {
      title: "For Kass",
      subtitle: "An elegant little universe, made only for you.",
      herName: "Kass",
      yourName: "Chirag",
      greeting: "Hi Kass,",
      specialDateLabel: "Our beginning",
      specialDate: "15 November 2025",
      storyBegan: "The day our story began.",
      distanceMessage:
        "We haven’t met yet, but somehow you already feel like home to me. Thank you for making time for me, for always listening, and for loving me the way you do. The world will fall short if I start explaining how much I love you. No matter how busy I get with work or studies, you are always on my mind and in my thoughts. I love every second I spend with you, and I can listen to you all day. Even without meeting in person, we have built a beautiful future together in our conversations. I am so excited for everything to take place—from our first meeting to involving our families and creating a life together. There are so many exciting things waiting for us, and I cannot wait to do everything with you. Just stay by my side always. Coming from different cultures, food choices, and languages, and with this long distance between us, choosing each other is such a big deal. I hope we can make this a very successful relationship and make each other better in the process. I love you so much. Today is your special day, and I am not with you, but hopefully, our future birthdays will be together. This is a small effort I made to express my feelings. I hope you like it. Happiest birthday to the prettiest woman ever.",
      foreverPromise: "Stay with me forever.",
      countdownLabel: "It's going to be best moment of our lives",
      nextDate: null as string | null,
      releaseDate: "2026-04-01T00:00:00",
      password: "mychicken",

      lockEyebrow: "Something is waiting for my Kass",
      lockTitle: "It opens on 1 April 2026",
      lockMessage:
        "Something special for a very special person. It is locked for now. Until the countdown ends, keep guessing…",
      lockFooter: "Come back exactly at 00:00 on 1 April 2026.",
      daysLabel: "Days",
      hoursLabel: "Hours",
      minutesLabel: "Minutes",
      secondsLabel: "Seconds",

      nextMeetingTitle: "Our first meeting",
      nextMeetingMonth: "May 2026",
      nextMeetingText:
        "We are still dreaming, planning, and waiting for our moment.",
      daysToGo: "days to go",

      distanceEyebrow: "Across countries, still us",
      distanceTitle: "Our distance map",
      currentCities: "Current cities",
      youLabel: "You",
      herLabel: "Her",
      distanceLabel: "Distance",
      distanceSubtext: "between Erlangen and Madrid",
      homeCountries: "Home countries",
      yourHome: "My home",
      herHomeCountry: "Her home",
      countriesText:
        "From India to Peru, from Erlangen to Madrid — our story has crossed more than borders. It found its own way.",

      quizTitle: "Little Quiz",
      quizQuestions: [
        "Who loves you the most?",
        "Who misses you more than you realize?",
        "Who would travel any distance just to see you?",
        "Who understands you better than anyone else?",
        "Who chose you and keeps choosing you?",
        "Who is your favorite problematic person?",
      ],
      wrongOption: "Others",
      rightOption: "Chirag",
      quizRight: "Correct ❤️ Obviously.",
      quizWrong: "Wrong 😌 Try again.",

      holdTitle: "Hold this 💌",
      holdButton: "Press & Hold",
      holdHint: "Hold for a second to reveal it.",
      holdReveal:
        "I love you more than distance, time, and everything in between.❤️",

      privateEyebrow: "Private corner",
      privateTitle: "A hidden page for you",
      passwordPrompt: "Enter the password to unlock your private message.",
      passwordPlaceholder: "Enter password",
      unlockButton: "Unlock",
      wrongPassword: "Wrong password. Try the sweet nickname again.",
      unlockedLabel: "Unlocked",
      onlyForYou: "Only for you, Kass",
      hiddenText1:
        "No matter how much distance is between us, my heart keeps finding you. One day this page will become a memory, because distance will end and I’ll finally be there with you.",
      hiddenText2:
        "Until then, keep this truth with you: you are loved, chosen, missed, and deeply treasured by me forever and ever.",

      finalTitle: "One last thing",
      finalMessage:
        "Thanks for existing in my life. I love you so much, Babe. I can’t wait to see you. And all I want… from you is to be mine forever. This is just a small effort to make you feel special since I am not there with you today. Hope it will bring a smile on your face. If it does, then send me a picture (Jajaja). You deserve all the love babe because you're my mine, for life! And I'm already married to you in my mind, of course with 10 kids",
      locations: {
        from: "Erlangen, Germany",
        to: "Madrid, Spain",
        homeFrom: "India",
        homeTo: "Peru",
        distanceKm: "1,550+ km",
        mapEmbed:
          "https://maps.google.com/maps?f=d&source=s_d&saddr=Erlangen,+Germany&daddr=Madrid,+Spain&output=embed",
      },
    },

    es: {
      title: "Para Kass",
      subtitle: "Un pequeño universo elegante, hecho solo para ti.",
      herName: "Kass",
      yourName: "Chirag",
      greeting: "Hola Kass,",
      specialDateLabel: "Nuestro comienzo",
      specialDate: "15 Noviembre 2025",
      storyBegan: "El día en que comenzó nuestra historia.",
      distanceMessage:
        "Aún no nos hemos conocido en persona, pero de alguna manera ya te siento como mi hogar. Gracias por hacer tiempo para mí, por escucharme siempre y por amarme de la manera en que lo haces. El mundo se quedaría corto si empezara a explicar cuánto te amo. No importa lo ocupado que esté con el trabajo o los estudios, siempre estás en mi mente y en mis pensamientos. Amo cada segundo que paso contigo, y podría escucharte todo el día. Incluso sin habernos conocido en persona, hemos construido un futuro hermoso en nuestras conversaciones. Me emociona muchísimo todo lo que está por venir: desde nuestro primer encuentro hasta involucrar a nuestras familias y crear una vida juntos. Hay tantas cosas emocionantes esperándonos, y no puedo esperar para vivirlo todo contigo. Solo quédate siempre a mi lado. Venimos de culturas, comidas e idiomas diferentes, y con toda esta distancia entre nosotros, elegirnos el uno al otro es algo muy grande. Espero que podamos hacer de esta una relación muy exitosa y ayudarnos a ser mejores en el proceso. Te amo muchísimo. Hoy es tu día especial y yo no estoy contigo, pero ojalá nuestros próximos cumpleaños sean juntos. Este es un pequeño esfuerzo que hice para expresar mis sentimientos. Espero que te guste. Feliz cumpleaños a la mujer más hermosa de todas.",
      foreverPromise: "Quédate conmigo para siempre.",
      countdownLabel: "Ojalá en Mayo de 2026",
      nextDate: null as string | null,
      releaseDate: "2026-04-01T00:00:00",
      password: "mychicken",

      lockEyebrow: "Algo está esperando a mi Kass",
      lockTitle: "Se abre el 1 de abril de 2026",
      lockMessage:
        "Algo especial para una persona muy especial. Está bloqueado por ahora. Hasta que termine la cuenta regresiva, sigue adivinando…",
      lockFooter: "Vuelve exactamente a las 00:00 del 1 de abril de 2026.",
      daysLabel: "Días",
      hoursLabel: "Horas",
      minutesLabel: "Minutos",
      secondsLabel: "Segundos",

      nextMeetingTitle: "Próximo encuentro",
      nextMeetingMonth: "Mayo 2026",
      nextMeetingText:
        "Seguimos soñando, planeando y esperando nuestro momento.",
      daysToGo: "días para vernos",

      distanceEyebrow: "A través de países, seguimos siendo nosotros",
      distanceTitle: "Nuestro mapa de distancia",
      currentCities: "Ciudades actuales",
      youLabel: "Tú",
      herLabel: "Ella",
      distanceLabel: "Distancia",
      distanceSubtext: "entre Erlangen y Madrid",
      homeCountries: "Países de origen",
      yourHome: "Tu país",
      herHomeCountry: "Su país",
      countriesText:
        "De India a Perú, de Erlangen a Madrid — nuestra historia ha cruzado más que fronteras. Encontró su propio camino.",

      quizTitle: "Pequeño quiz",
      quizQuestions: [
        "¿Quién te ama más?",
        "¿Quién te extraña más de lo que imaginas?",
        "¿Quién viajaría cualquier distancia solo para verte?",
        "¿Quién te entiende mejor que nadie?",
        "¿Quién te eligió y te sigue eligiendo cada día?",
        "¿Quién es tu persona problemática favorita?",
      ],
      wrongOption: "Otros",
      rightOption: "Chirag",
      quizRight: "Correcto ❤️ Obviamente.",
      quizWrong: "Incorrecto 😌 Inténtalo otra vez.",

      holdTitle: "Mantén esto 💌",
      holdButton: "Mantén presionado",
      holdHint: "Mantén presionado un segundo para revelarlo.",
      holdReveal:
        "Te amo más que a la distancia, al tiempo y a todo lo que existe entre nosotros.❤️",

      privateEyebrow: "Rincón privado",
      privateTitle: "Una página secreta para ti",
      passwordPrompt: "Ingresa la contraseña para desbloquear tu mensaje privado.",
      passwordPlaceholder: "Ingresa la contraseña",
      unlockButton: "Desbloquear",
      wrongPassword:
        "Contraseña incorrecta. Intenta con ese apodo dulce otra vez.",
      unlockedLabel: "Desbloqueado",
      onlyForYou: "Solo para ti, Kass",
      hiddenText1:
        "No importa la distancia que nos separe, mi corazón siempre te encuentra. Algún día esta página será solo un recuerdo, porque la distancia terminará y por fin estaré contigo.",
      hiddenText2:
        "Hasta entonces, guarda esta verdad contigo: eres amado, elegido, extrañado y profundamente apreciado por mí para siempre.",

      finalTitle: "Una última cosa",
      finalMessage:
        "Gracias por existir en mi vida. Te amo muchísimo, mi amor. No puedo esperar a verte. Y todo lo que quiero… de ti es que seas mía para siempre. Esto es solo un pequeño gesto para hacerte sentir especial, ya que hoy no estoy contigo. Espero que te saque una sonrisa. Si es así, mándame una foto (jajaja). Te mereces todo el amor, cariño, porque eres mía, ¡para siempre! Y en mi mente ya estoy casada contigo, por supuesto, con 10 hijos.",

      locations: {
        from: "Erlangen, Alemania",
        to: "Madrid, España",
        homeFrom: "India",
        homeTo: "Perú",
        distanceKm: "1,550+ km",
        mapEmbed:
          "https://www.google.com/maps?q=Erlangen%2CGermany&ll=46.5,1.5&z=4&output=embed",
      },
    },
  };

  const data = content[lang];

  const now = new Date();
  const target = data.nextDate ? new Date(data.nextDate) : null;
  const diff = target ? target.getTime() - now.getTime() : null;
  const days =
    diff !== null ? Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))) : null;

  const releaseDate = new Date(data.releaseDate);
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isUnlocked = currentTime >= releaseDate;
  const releaseDiff = releaseDate.getTime() - currentTime.getTime();
  const remaining = Math.max(0, releaseDiff);
  const releaseDays = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const releaseHours = Math.floor(
    (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const releaseMinutes = Math.floor(
    (remaining % (1000 * 60 * 60)) / (1000 * 60)
  );
  const releaseSeconds = Math.floor((remaining % (1000 * 60)) / 1000);

  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-black via-neutral-950 to-neutral-900 px-6 text-white">
        <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center shadow-2xl backdrop-blur">
          <div className="mb-6 flex justify-end gap-2">
            <button
              onClick={() => setLang("en")}
              className={`rounded-lg border px-3 py-1 text-sm transition ${
                lang === "en"
                  ? "border-white bg-white text-black"
                  : "border-white/20 bg-transparent text-white"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("es")}
              className={`rounded-lg border px-3 py-1 text-sm transition ${
                lang === "es"
                  ? "border-white bg-white text-black"
                  : "border-white/20 bg-transparent text-white"
              }`}
            >
              ES
            </button>
          </div>

          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            {data.lockEyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            {data.lockTitle}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
            {data.lockMessage}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="text-3xl font-semibold md:text-4xl">
                {releaseDays}
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">
                {data.daysLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="text-3xl font-semibold md:text-4xl">
                {releaseHours}
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">
                {data.hoursLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="text-3xl font-semibold md:text-4xl">
                {releaseMinutes}
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">
                {data.minutesLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="text-3xl font-semibold md:text-4xl">
                {releaseSeconds}
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">
                {data.secondsLabel}
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-white/45">{data.lockFooter}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-100 via-white to-neutral-200 text-slate-800">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6 flex justify-end gap-2">
          <button
            onClick={() => setLang("en")}
            className={`rounded-lg border px-3 py-1 text-sm transition ${
              lang === "en"
                ? "border-black bg-black text-white"
                : "border-neutral-300 bg-white text-slate-800"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang("es")}
            className={`rounded-lg border px-3 py-1 text-sm transition ${
              lang === "es"
                ? "border-black bg-black text-white"
                : "border-neutral-300 bg-white text-slate-800"
            }`}
          >
            ES
          </button>
        </div>

        <section className="mb-12 rounded-3xl border border-neutral-200 bg-white p-10 shadow-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
            {data.yourName} → {data.herName}
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight">
            {data.title}
          </h1>
          <p className="mt-3 text-lg text-gray-500">{data.subtitle}</p>

          <div className="mt-6 border-t border-neutral-200 pt-6">
            <p className="text-lg">{data.greeting}</p>
            <p className="mt-2 text-gray-600">{data.distanceMessage}</p>
            <p className="mt-3 font-medium text-gray-800">
              {data.foreverPromise}
            </p>
          </div>
        </section>

        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
              {data.nextMeetingTitle}
            </p>
            {days ? (
              <>
                <div className="mt-4 text-6xl font-bold">{days}</div>
                <p className="mt-2 text-gray-500">{data.daysToGo}</p>
              </>
            ) : (
              <>
                <div className="mt-4 text-3xl font-semibold">
                  {data.nextMeetingMonth}
                </div>
                <p className="mt-2 text-gray-500">{data.nextMeetingText}</p>
              </>
            )}
            <p className="mt-4 text-sm text-gray-400">{data.countdownLabel}</p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
              {data.specialDateLabel}
            </p>
            <p className="mt-4 text-3xl font-semibold">{data.specialDate}</p>
            <p className="mt-3 text-gray-500">{data.storyBegan}</p>
          </div>
        </section>

        <section className="mb-10 rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
                {data.distanceEyebrow}
              </p>
              <h2 className="text-2xl font-semibold">{data.distanceTitle}</h2>
            </div>
            <p className="text-sm text-gray-500">
              {data.locations.from} → {data.locations.to}
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="overflow-hidden rounded-2xl border border-neutral-200">
              <iframe
                title="Map showing Erlangen and Madrid"
                src={data.locations.mapEmbed}
                className="h-[500px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                  {data.currentCities}
                </p>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-sm text-gray-400">{data.youLabel}</p>
                    <p className="font-medium text-gray-800">
                      {data.locations.from}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{data.herLabel}</p>
                    <p className="font-medium text-gray-800">
                      {data.locations.to}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-black p-5 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {data.distanceLabel}
                </p>
                <p className="mt-2 text-3xl font-semibold">
                  {data.locations.distanceKm}
                </p>
                <p className="mt-2 text-sm text-white/75">
                  {data.distanceSubtext}
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                  {data.homeCountries}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-neutral-50 px-4 py-3">
                  <div>
                    <p className="text-sm text-gray-400">{data.yourHome}</p>
                    <p className="font-medium">
                      🇮🇳 {data.locations.homeFrom}
                    </p>
                  </div>
                  <div className="text-gray-300">♥</div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      {data.herHomeCountry}
                    </p>
                    <p className="font-medium">
                      🇵🇪 {data.locations.homeTo}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-neutral-50 p-5 text-sm leading-7 text-gray-600">
            {data.countriesText}
          </div>
        </section>

        <section className="mb-10 rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-semibold">{data.quizTitle}</h2>
          <Quiz
            questions={data.quizQuestions}
            wrongOption={data.wrongOption}
            rightOption={data.rightOption}
            rightText={data.quizRight}
            wrongText={data.quizWrong}
          />
        </section>

        <section className="mb-10 rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg text-center">
          <h2 className="text-2xl font-semibold">{data.holdTitle}</h2>
          <HoldMessage
            buttonText={data.holdButton}
            hintText={data.holdHint}
            revealText={data.holdReveal}
          />
        </section>

        <section className="mb-10 rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
            {data.privateEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold">{data.privateTitle}</h2>
          <SecretPage
            password={data.password}
            herName={data.herName}
            promptText={data.passwordPrompt}
            placeholderText={data.passwordPlaceholder}
            unlockText={data.unlockButton}
            errorText={data.wrongPassword}
            unlockedText={data.unlockedLabel}
            onlyForYouText={data.onlyForYou}
            hiddenText1={data.hiddenText1}
            hiddenText2={data.hiddenText2}
          />
        </section>

        <section className="rounded-3xl bg-black p-10 text-white shadow-xl">
          <h2 className="text-3xl font-semibold">{data.finalTitle}</h2>
          <p className="mt-4 text-lg leading-8">{data.finalMessage}</p>
        </section>
      </div>
    </div>
  );
}

function Quiz({
  questions,
  wrongOption,
  rightOption,
  rightText,
  wrongText,
}: {
  questions: string[];
  wrongOption: string;
  rightOption: string;
  rightText: string;
  wrongText: string;
}) {
  const [step, setStep] = React.useState(0);
  const [answer, setAnswer] = React.useState<string | null>(null);

  const handleAnswer = (type: string) => {
    setAnswer(type);

    setTimeout(() => {
      setAnswer(null);
      setStep((prev) => (prev + 1) % questions.length);
    }, 1200);
  };

  return (
    <div className="mt-6">
      <p className="text-gray-700">{questions[step]}</p>

      <div className="mt-3 flex flex-wrap gap-3">
        <button
          onClick={() => handleAnswer("wrong")}
          className="rounded-xl border border-neutral-300 px-4 py-2 transition hover:bg-neutral-50"
        >
          {wrongOption}
        </button>

        <button
          onClick={() => handleAnswer("right")}
          className="rounded-xl border border-neutral-300 px-4 py-2 transition hover:bg-neutral-50"
        >
          {rightOption}
        </button>
      </div>

      {answer === "right" && (
        <p className="mt-3 text-gray-700">{rightText}</p>
      )}

      {answer === "wrong" && (
        <p className="mt-3 text-gray-500">{wrongText}</p>
      )}
    </div>
  );
}

function HoldMessage({
  buttonText,
  hintText,
  revealText,
}: {
  buttonText: string;
  hintText: string;
  revealText: string;
}) {
  const [show, setShow] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = () => {
    timerRef.current = setTimeout(() => setShow(true), 1200);
  };

  const cancel = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <div className="mt-6">
      <button
        onMouseDown={start}
        onMouseUp={cancel}
        onMouseLeave={cancel}
        onTouchStart={start}
        onTouchEnd={cancel}
        className="rounded-xl border border-neutral-300 px-6 py-3 transition hover:bg-neutral-50"
      >
        {buttonText}
      </button>

      <p className="mt-3 text-sm text-gray-400">{hintText}</p>

      {show && (
        <p className="mt-4 text-lg text-gray-700">{revealText}</p>
      )}
    </div>
  );
}

function SecretPage({
  password,
  herName,
  promptText,
  placeholderText,
  unlockText,
  errorText,
  unlockedText,
  onlyForYouText,
  hiddenText1,
  hiddenText2,
}: {
  password: string;
  herName: string;
  promptText: string;
  placeholderText: string;
  unlockText: string;
  errorText: string;
  unlockedText: string;
  onlyForYouText: string;
  hiddenText1: string;
  hiddenText2: string;
}) {
  const [input, setInput] = React.useState("");
  const [unlocked, setUnlocked] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleUnlock = () => {
    if (input.trim().toLowerCase() === password.toLowerCase()) {
      setUnlocked(true);
      setError("");
    } else {
      setUnlocked(false);
      setError(errorText);
    }
  };

  return (
    <div className="mt-6">
      {!unlocked ? (
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
          <p className="text-gray-700">{promptText}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholderText}
              className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-500"
            />
            <button
              onClick={handleUnlock}
              className="rounded-xl bg-black px-5 py-3 text-white transition hover:opacity-90"
            >
              {unlockText}
            </button>
          </div>
          {error && <p className="mt-3 text-sm text-gray-500">{error}</p>}
        </div>
      ) : (
        <div className="rounded-2xl bg-black p-6 text-white">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">
            {unlockedText}
          </p>
          <h3 className="mt-2 text-2xl font-semibold">
            {onlyForYouText.replace("Kass", herName)}
          </h3>
          <p className="mt-4 leading-8 text-white/90">{hiddenText1}</p>
          <p className="mt-4 leading-8 text-white/90">{hiddenText2}</p>
        </div>
      )}
    </div>
  );
}