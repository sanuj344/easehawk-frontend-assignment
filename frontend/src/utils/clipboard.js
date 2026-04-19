export const copyToClipboard = async (text, toast) => {
  try {
    await navigator.clipboard.writeText(text);
    if (toast) toast.success('Copied to clipboard!', { id: 'clipboard' });
    return true;
  } catch {
    if (toast) toast.error('Failed to copy.', { id: 'clipboard' });
    return false;
  }
};
