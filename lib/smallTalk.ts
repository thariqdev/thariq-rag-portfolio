// Friendly replies to small talk ("hi", "how are you", "who are you"). These are not questions about documents,
// so they get a fixed reply with no search and no model. Anything else goes to retrieval as usual.

const ASK = "Ask me about Thariq's projects, skills, experience or how to contact him.";
const GREETING = /^(hi+|hello+|hey+|hiya|yo|good ?(morning|afternoon|evening|day))( (there|thariq|bro|team))?\b */;

// Each pattern must match the WHOLE message, so "how are you using RAG?" is still answered from the documents.
const REPLIES: [RegExp, string][] = [
  [/^(how (are|r) (you|u)( doing)?|how are you going|how'?s it going|how is it going|how do you do|what'?s up|wass?up|sup)$/,
    `I'm doing great, thanks for asking! 😊 ${ASK}`],
  [/^((who|what) (are|r) (you|u)|what'?s your name|what is your name|(tell me about|introduce) yourself)$/,
    `I'm Thariq's assistant, an AI that answers questions about him from his own documents. ${ASK}`],
  [/^are (you|u) (a |an )?(real( person)?|human|bot|robot|ai|thariq)$/,
    `I'm an AI assistant, not a person. I answer from Thariq's documents. ${ASK}`],
  [/^(what can (you|u) do( for me)?|what do (you|u) do|how can (you|u) help( me)?|can (you|u) help( me)?|help( me)?|what (can|should) i ask( you)?)$/,
    "I can tell you about Thariq's projects and their links, his skills, work experience, education, availability and contact details. What would you like to know?"],
  [/^((ok(ay)? )?(thanks|thank (you|u)|thx|cheers)( (so|very) much| a lot)?|ok(ay)?|cool|great|nice|awesome|got it)$/,
    "You're welcome! Happy to help. Is there anything else you'd like to know about Thariq?"],
  [/^(bye|good ?bye|see (you|ya)( later)?|good ?night)$/,
    "Goodbye, and thanks for stopping by! 👋"],
];

// Returns the reply, or null when the message is a real question.
export function smallTalk(message: string): string | null {
  // Lower case, no punctuation or emoji, single spaces: "Good  morning!!" becomes "good morning".
  const text = message.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
  const greeting = text.match(GREETING);
  // What is left after the greeting, so "hi, how are you?" also works.
  const rest = text.slice(greeting?.[0].length ?? 0).replace(/ (today|bro|buddy|there|sir)$/, "");

  if (greeting && !rest) {
    // Say "Good morning" back to "good morning".
    const hello = greeting[2] ? `Good ${greeting[2]}` : "Hi there";
    return `${hello}! 👋 I'm Thariq's assistant. ${ASK}`;
  }
  return REPLIES.find(([pattern]) => pattern.test(rest))?.[1] ?? null;
}
