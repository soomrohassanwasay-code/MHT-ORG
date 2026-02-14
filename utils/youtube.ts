
/**
 * URL PARSING LOGIC
 * Extracts the YouTube Video ID from various URL formats.
 */
export const extractYoutubeId = (url: string): string | null => {
  if (!url) return null;
  
  // Supported formats:
  // - https://www.youtube.com/watch?v=VIDEO_ID
  // - https://youtu.be/VIDEO_ID
  // - https://www.youtube.com/shorts/VIDEO_ID
  // - https://m.youtube.com/watch?v=VIDEO_ID
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);

  return (match && match[2].length === 11) ? match[2] : null;
};

/**
 * THUMBNAIL GENERATION LOGIC
 * Generates the high-quality static thumbnail URL for a YouTube video.
 */
export const getYoutubeThumbnail = (url: string): string => {
  const videoId = extractYoutubeId(url);
  if (!videoId) return 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800';
  
  // hqdefault.jpg is the most reliable high-quality static image
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
};

/**
 * VALIDATION LOGIC
 * Checks if a string is a valid YouTube link that we can extract an ID from.
 */
export const isValidYoutubeUrl = (url: string): boolean => {
  return extractYoutubeId(url) !== null;
};
