interface INavigation {
  id: number;
  title: string;
  link: string;
}

export const NAVIGATORS: INavigation[] = [
  {
    id: 1,
    title: 'Главная',
    link: '',
  },
  {
    id: 2,
    title: 'Пользователи',
    link: 'usersPage',
  },
];
