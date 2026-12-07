const vocative = /^(?:(?:hey|hi|hello)\s+)?mook\s*[,!:]\s*/i;
const feedbackRequest = /^(?:(?:(?:could|would|can|will) you(?: please)?|please)\s+)?(unlike|unfavou?rite|like|favou?rite|heart|upvote)\s+(.+)$/i;
const giveHeart = /^(?:(?:(?:could|would|can|will) you(?: please)?|please)\s+)?give\s+(.+?)\s+(?:a heart|a like|a thumbs up)[.?!]*$/i;
const appreciation = /\b(?:lovely|beautiful|wonderful|nice work|good job|great work|good eye|well done|proud of you|no rush|take (?:it at your own pace|your time)|thanks|thank you|i appreciate)\b/i;
const subjectivePraise = /^i\s+(?:(?:really|absolutely)\s+)?(?:lik(?:e|ed)|lov(?:e|ed)|ador(?:e|ed)|enjoy(?:ed)?)\s+(.+)$/i;

export function readArtSpeech(message) {
  const speech = message.trim().replace(vocative, '');
  const conversationalLike = /^like\s+(?:i|we|you|they)\s+(?:said|mentioned|thought|meant)\b/i.test(speech);
  const request = conversationalLike ? null : speech.match(feedbackRequest);
  const heart = speech.match(giveHeart);
  if (heart) return { kind: 'feedback', liked: true, subject: heart[1].trim() };
  if (request) {
    const target = request[2].replace(/[.?!]+$/, '').replace(/,?\s+please$/i, '').trim();
    return { kind: 'feedback', liked: !/^un/i.test(request[1]), subject: target };
  }
  if (speech.includes('?')) {
    const reflection = speech.match(/^what\s+(?:inspired|gave you the idea for)\s+([^?]+)\?$/i);
    return reflection ? { kind: 'reflection', subject: reflection[1].trim() } : null;
  }

  const firstClause = speech.split(/(?<=[.!])\s+/)[0];
  const subject = (value) => value.replace(/[,\s]+mook[.!]*$/i, '').replace(/[.!]+$/, '').trim();
  const correction = firstClause.match(/^(?:oh,?\s+)?(?:i meant|i was talking about)\s+(.+)/i);
  if (correction) return { kind: 'clarification', subject: subject(correction[1]) };
  if (/(?:^|[.!]\s+|,\s+)(?:now\s+|please\s+)?(?:paint|draw|sculpt|build|fix|move|repair|play)\b/i.test(speech)) return null;
  const praise = firstClause.match(subjectivePraise);
  if (praise && !/^to\s/i.test(praise[1])) return { kind: 'encouragement', subject: subject(praise[1]) };
  if (appreciation.test(speech)) return { kind: 'encouragement', subject: null };
  const comparison = firstClause.match(/\b(?:looks?|sounds?|seems?)\s+like\s+(.+)/i);
  if (comparison) return { kind: 'comparison', subject: subject(comparison[1]) };
  return null;
}

export function artworkTitleKey(title) {
  return String(title ?? '').normalize('NFKC').replace(/[’‘]/g, "'")
    .replace(/^[\s"“”]+|[\s"“”]+$/g, '').replace(/\s+/g, ' ').toLowerCase();
}

export function refersToFocus(subject, focusTitle) {
  if (!focusTitle) return false;
  if (!subject || /^(?:it|this|that|your work|(?:this|that|your|the) (?:piece|project|study|painting|sculpture))$/i.test(subject)) return true;
  if (/^(?:another|a different|the other|your other)\b/i.test(subject)) return false;
  const titleWords = artworkTitleKey(focusTitle).match(/[a-z0-9]+/g) ?? [];
  const subjectWords = artworkTitleKey(subject).match(/[a-z0-9]+/g) ?? [];
  const generic = new Set(['your', 'the', 'this', 'that', 'with', 'and', 'you', 'are', 'mook', 'what', 'painting', 'work', 'study', 'open', 'piece']);
  return subjectWords.some((word) => word.length >= 3 && !generic.has(word) && titleWords.includes(word));
}
