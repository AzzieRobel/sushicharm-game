export const calculateWin = (
  sushi0: string,
  sushi1: string,
  sushi2: string,
): number => {
  let coins = 0;

  if (sushi0 === 'EBI' && sushi1 === 'EBI' && sushi2 === 'EBI') {
    coins = 50;
  }
  else if (sushi0 === 'EBI' && sushi1 === 'EBI') {
    coins = 40;
  }
  else if (sushi1 === 'EBI' && sushi2 == 'EBI') {
    coins = 40;
  }
  else if (sushi0 === 'MAGURO' && sushi1 === 'MAGURO' && sushi2 === 'MAGURO') {
    coins = 20;
  }
  else if (sushi0 === 'MAGURO' && sushi1 === 'MAGURO') {
    coins = 10;
  }
  else if (sushi1 === 'MAGURO' && sushi2 === 'MAGURO') {
    coins = 10;
  }
  else if (sushi0 === 'SAKE' && sushi1 === 'SAKE' && sushi2 === 'SAKE') {
    coins = 15;
  }
  else if (sushi0 === 'SAKE' && sushi1 === 'SAKE') {
    coins = 5;
  }
  else if (sushi1 === 'SAKE' && sushi2 === 'SAKE') {
    coins = 5;
  }
  else if (sushi0 === 'MAKI' && sushi1 === 'MAKI' && sushi2 === 'MAKI') {
    coins = 5;
  }

  return coins;
};