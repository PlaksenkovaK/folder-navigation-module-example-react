import type { CompanyTreeNode } from '@/shared/types/company';

export const MOCK_COMPANY_TREE: CompanyTreeNode[] = [
  {
    id: 'root-1',
    name: 'ООО Альфа',
    children: [
      {
        id: 'alpha-1',
        name: 'Альфа Логистика',
        children: [
          { id: 'alpha-1-1', name: 'Альфа Логистика Центр', children: [] },
          { id: 'alpha-1-2', name: 'Альфа Логистика Север', children: [] },
        ],
      },
      {
        id: 'alpha-2',
        name: 'Альфа Ритейл',
        children: [],
      },
    ],
  },
  {
    id: 'root-2',
    name: 'ЗАО Бета',
    children: [
      {
        id: 'beta-1',
        name: 'Бета Сервис',
        children: [{ id: 'beta-1-1', name: 'Бета Сервис Москва', children: [] }],
      },
    ],
  },
  {
    id: 'root-3',
    name: 'Гамма Тех',
    children: [],
  },
];
