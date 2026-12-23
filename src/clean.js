import { HELPER_TAGS, removeBlocks } from '../sable-core/tags.js';

/** Remove private/helper markup from a chat message before it reaches the side model. */
export function cleanMessage(value) {
  // An unclosed helper block owns the remainder of the message.
  let text = removeBlocks(value, HELPER_TAGS, { to: ' ', unclosed: true });
  // Picture tags first, quotes respected: their instruction may hold a «>», and the rest of the tag would stay as text.
  text = text.replace(/<(?:img|video)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, ' ').replace(/\[IMG:GEN:\{[\s\S]*?\}\]/g, ' ');
  text = text.replace(/<!--[\s\S]*?(?:-->|$)/g, ' ');
  text = text.replace(/<[^>]*>/g, ' ');
  return text.replace(/\s+/g, ' ').trim();
}

export const clean = cleanMessage;
