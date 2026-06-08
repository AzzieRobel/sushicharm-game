import { Sushi } from './enums';

const segmentToSushi = (reel: number, segment: number): Sushi | undefined => {
  const reelMaps: Record<number, Sushi[]> = {
    0: [
      Sushi.sake,
      Sushi.sake,
      Sushi.maki,
      Sushi.maki,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
      Sushi.ebi,
      Sushi.sake,
      Sushi.sake,
      Sushi.maki,
      Sushi.maki,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
      Sushi.ebi,
    ],
    1: [
      Sushi.sake,
      Sushi.maki,
      Sushi.maguro,
      Sushi.ebi,
      Sushi.sake,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
      Sushi.sake,
      Sushi.maki,
      Sushi.maguro,
      Sushi.ebi,
      Sushi.sake,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
    ],
    2: [
      Sushi.sake,
      Sushi.maki,
      Sushi.sake,
      Sushi.ebi,
      Sushi.maguro,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
      Sushi.sake,
      Sushi.maki,
      Sushi.sake,
      Sushi.ebi,
      Sushi.maguro,
      Sushi.sake,
      Sushi.maguro,
      Sushi.sake,
    ],
  };

  const normalizedSegment = segment % 16;
  return reelMaps[reel]?.[normalizedSegment];
};

export default segmentToSushi;
