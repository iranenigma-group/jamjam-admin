// ----------------------------------------------------------------------

export function useMessage({ message, user, currentUserId }) {

  const senderDetails =
    message.admin?.id
      ? { type: 'me', ...message?.admin }
      : { type: "user", ...user };

  const me = senderDetails.type === 'me';

  const hasImage = message.contentType === 'image';

  return { hasImage, me, senderDetails };
}
