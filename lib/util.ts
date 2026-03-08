export function getTimestamp() {
  // This runs on the server at request time
  return new Date().toLocaleString();
}
