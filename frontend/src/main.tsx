import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary.tsx'
import { AppProvider } from '@/contexts/app.context.tsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0
    }
  }
})

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <ErrorBoundary>
          {/* <MantineProvider theme={theme}>
            <ModalsProvider>
              <App />
            </ModalsProvider>
          </MantineProvider> */}
          <App />
        </ErrorBoundary>
      </AppProvider>
      {/* <ReactQueryDevtools initialIsOpen={false} buttonPosition='bottom-left' /> */}
    </QueryClientProvider>
  </BrowserRouter>
)
