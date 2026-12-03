interface IRoute {
  id: number;
  img: string;
  title: string;
  description: string;
  price: string;
  starRating: string;
}

export const ROUTES: IRoute[] = [
  {
    id: 1,
    img: '/images/mountain-lake-routes.png',
    title: 'Озеро возле гор',
    description: 'романтическое приключение',
    price: '480 $',
    starRating: '4.9',
  },
  {
    id: 2,
    img: '/images/night-mountains-routes.png',
    title: 'Ночь в горах',
    description: 'в компании друзей',
    price: '500 $',
    starRating: '4.5',
  },
  {
    id: 3,
    img: '/images/mountain-warm-up-routes.png',
    title: 'Растяжка в горах',
    description: 'для тех, кто забоится о себе',
    price: '230 $',
    starRating: '5.0',
  },
];
