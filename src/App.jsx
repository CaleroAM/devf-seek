import History from './components/History'
import Chat from './components/Chat'
import { ChatProvider } from './context/chat-context'
import { ConfigProvider } from './context/config-context'

export default function App() {
  return (
    // dos contextos: uno para los chats y otro para la configuración
    <ConfigProvider>
      <ChatProvider>
        <div className="flex h-screen text-white">
          <History />
          <Chat />
        </div>
      </ChatProvider>
    </ConfigProvider>
  )
}
