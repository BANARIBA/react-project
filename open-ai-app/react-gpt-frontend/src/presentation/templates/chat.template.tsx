import { useState } from "react";
import { GptMessage } from "../components/chat-bubbles/GptMessage";
import { MyMessage } from "../components/chat-bubbles/MyMessage";
import { TextMessageBox } from "../components/chat-input-boxes/TextMessageBox";
import { TypingLoader } from "../components/loaders/TypingLoader";

type Message = {
  text: string;
  isGpt: boolean;
};

export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string): Promise<void> => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text: text, isGpt: false }]);
    // TODO: USE CASE
    setIsLoading(false);
    // TODO: agregar mensaje isGpt: true
  }

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenidos */}
          <GptMessage text="Hola, puedes escribir tu texto en espanol, y te ayudo con las correcciones." />
          {messages.map((message, index) =>
            message.isGpt ? (
              <GptMessage key={index} text="esto es de open ai" />
            ) : (
              <MyMessage key={index} text={message.text} />
            ),
          )}
          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              <TypingLoader className="fade-in" />
            </div>
          )}
        </div>
      </div>
      <TextMessageBox
        onSendMessage={handlePost}
        placeholder="Escribe lo que deseas aqui"
        disabledCorrections={true}
      />
    </div>
  );
};
