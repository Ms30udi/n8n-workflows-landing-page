/**
 * Copy workflow JSON to clipboard
 * @param {Object} json - n8n workflow JSON
 * @param {Function} onSuccess - optional callback
 * @param {Function} onError - optional callback
 */
export async function copyJson(json, onSuccess, onError) {
  try {
    const formatted = JSON.stringify(json, null, 2);
    await navigator.clipboard.writeText(formatted);

    if (onSuccess) onSuccess();
  } catch (error) {
    console.error("Copy JSON failed:", error);
    if (onError) onError(error);
  }
}
