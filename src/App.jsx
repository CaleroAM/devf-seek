import History from './components/History'
import Chat from './components/Chat'
import { ChatProvider } from './context/chat-context'

export default function App() {
  return (
    <ChatProvider>
      <div className="flex h-screen text-white">
        <History />
        <Chat />
      </div>
    </ChatProvider>
  )
}
