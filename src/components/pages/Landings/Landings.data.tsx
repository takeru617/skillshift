interface Landing {
  id: number;
  name: string;
  link: string;
}

interface Landings {
  landings: Landing[];
}

export const landings: Landings = {
  landings: [
    { id: 1, name: 'Flutter разработчик лид', link: '/flutter1' },
    { id: 2, name: 'Flutter разработчик трипваер', link: '/flutter2' },
    { id: 3, name: 'Flutter разработчик основное предложение', link: '/flutter3' },
  ],
};
