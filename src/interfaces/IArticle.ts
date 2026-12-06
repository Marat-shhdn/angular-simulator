interface IArticles {
  id: number;
  img: string;
  title: string;
  description: string;
  date: string;
  link?: string;
}

export const ARTICLES: IArticles[] = [
  {
    id: 1,
    img: '/images/italia-article.png',
    title: 'Красивая Италия, какая она в реальности?',
    description:
      'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    date: '01/04/2023',
  },
  {
    id: 2,
    img: '/images/word-open-article.png',
    title: 'Долой сомнения! Весь мир открыт для вас!',
    description:
      'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
    date: '01/04/2023',
  },
  {
    id: 3,
    img: '/images/preparation-article.png',
    title: 'Как подготовиться к путешествию в одиночку?',
    description: 'Для современного мира базовый вектор развития предполагает.',
    date: '01/04/2023',
  },
  {
    id: 4,
    img: '/images/india-article.png',
    title: 'Индия ... летим?',
    description: 'Для современного мира базовый.',
    date: '01/04/2023',
  },
];
