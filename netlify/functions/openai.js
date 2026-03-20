import OpenAI from 'openai';

export default async (req) => {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const { action, story_text, story_bible } = await req.json();

  let system = "";
  let user = "";

  if (action === 'describe') {
    system = "Eres un editor literario experto en 'show don't tell'. Genera descripciones sensoriales ricas.";
    user = `Story Bible: ${story_bible}\n\nTexto: ${story_text}\n\nGenera 6-8 descripciones sensoriales detalladas y literarias.`;
  } else if (action === 'rewrite') {
    system = "Eres un editor literario de alto nivel. Reescribe usando 'show don't tell'.";
    user = `Story Bible: ${story_bible}\n\nTexto original: ${story_text}\n\nReescribe el párrafo completo.`;
  } else if (action === 'expand') {
    system = "Eres un co-autor creativo. Continúa la historia manteniendo tono y personajes.";
    user = `Story Bible: ${story_bible}\n\nÚltimo párrafo: ${story_text}\n\nContinúa con 200-300 palabras.`;
  } else if (action === 'brainstorm') {
    system = "Eres un brainstormer creativo de ficción.";
    user = `Story Bible: ${story_bible}\n\nTexto actual: ${story_text}\n\nGenera 8 ideas originales (twists, diálogos, conflictos).`;
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ],
      temperature: 0.75,
      max_tokens: 900
    });

    return new Response(JSON.stringify({
      result: response.choices[0].message.content
    }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
};