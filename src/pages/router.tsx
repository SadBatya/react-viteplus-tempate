import { HomePage } from './home-page'

import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
  },
])
