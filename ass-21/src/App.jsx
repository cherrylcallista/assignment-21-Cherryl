import { GlobalProvider, AppLayout } from './components/componentsExport'

function App() {
    return (
        <GlobalProvider>
            <AppLayout />
        </GlobalProvider>
    )
}

export default App
