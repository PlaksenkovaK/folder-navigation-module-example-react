import { RouterProvider } from 'react-router/dom';
import { router } from '@/app/routes';
import withQueryProvider from '@/app/providers/queryProvider';

function RootLayout() {
  return <RouterProvider router={router} />;
}

export default withQueryProvider(RootLayout);
