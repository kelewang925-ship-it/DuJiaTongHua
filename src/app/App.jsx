import { RouterProvider } from 'react-router';
import { CoupleProvider } from './context/CoupleContext';
import { router } from './routes';

export default function App() {
  return (
    <CoupleProvider>
      <RouterProvider router={router} />
    </CoupleProvider>
  );
}
