/**
 * Download workflow JSON as file
 * @param {Object} json - n8n workflow JSON
 * @param {String} filename - file name without extension
 */
export function downloadJson(json, filename = "workflow") {
  const formatted = JSON.stringify(json, null, 2);
  const blob = new Blob([formatted], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${filename}.json`;
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
