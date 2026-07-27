export function formatName(name: string): string {
  if (!name) return '';
  const lowerParticles = ['da', 'de', 'do', 'das', 'dos', 'e'];
  
  // Remove extra spaces
  const cleanName = name.replace(/\s+/g, ' ').trim();
  
  return cleanName
    .split(' ')
    .map((word, index) => {
      const lowerWord = word.toLowerCase();
      if (index > 0 && lowerParticles.includes(lowerWord)) {
        return lowerWord;
      }
      return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
    })
    .join(' ');
}
